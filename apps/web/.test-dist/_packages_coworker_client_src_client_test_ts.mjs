// ../../packages/coworker-client/src/client.test.ts
import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";

// ../../packages/http/src/fetchWithTimeout.ts
var DEFAULT_REQUEST_TIMEOUT_MS = 15e3;
var FetchTimeoutError = class extends Error {
  friendly = true;
  timeoutMs;
  constructor(timeoutMs) {
    super("Request timed out. Please try again or check backend deployment.");
    this.name = "FetchTimeoutError";
    this.timeoutMs = timeoutMs;
  }
};
async function fetchWithTimeout(url, options = {}, timeoutMs = DEFAULT_REQUEST_TIMEOUT_MS) {
  return consumeResponseWithTimeout(
    url,
    options,
    timeoutMs,
    async (response) => {
      await response.clone().arrayBuffer();
      return response;
    }
  );
}
async function consumeResponseWithTimeout(url, options, timeoutMs, consume) {
  const timeoutController = new AbortController();
  const timeoutId = globalThis.setTimeout(
    () => timeoutController.abort(),
    timeoutMs
  );
  const upstreamSignal = options.signal;
  if (upstreamSignal?.aborted) {
    globalThis.clearTimeout(timeoutId);
    throw new DOMException("The operation was aborted.", "AbortError");
  }
  const abortFromUpstream = () => timeoutController.abort();
  upstreamSignal?.addEventListener("abort", abortFromUpstream, { once: true });
  try {
    const response = await fetch(url, {
      ...options,
      signal: timeoutController.signal
    });
    return await consume(response, timeoutController.signal);
  } catch (error) {
    if (timeoutController.signal.aborted && !upstreamSignal?.aborted) {
      throw new FetchTimeoutError(timeoutMs);
    }
    throw error;
  } finally {
    globalThis.clearTimeout(timeoutId);
    upstreamSignal?.removeEventListener("abort", abortFromUpstream);
  }
}

// ../../packages/coworker-client/src/transport.ts
var transportKey = Symbol("Coworker API transport");
var WorkspaceError = class extends Error {
  constructor(message, status = 0, code) {
    super(message);
    this.status = status;
    this.code = code;
  }
};
function trustedBase(base) {
  if (base === "" || base === "/backend") return base;
  const value = new URL(base);
  if (value.protocol !== "https:" && !(value.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(value.hostname)) || value.username || value.password || value.search || value.hash) {
    throw new Error("Workspace API must use a configured HTTPS origin.");
  }
  return value.href.replace(/\/$/, "");
}
var WorkspaceTransport = class {
  constructor(base, getToken) {
    this.getToken = getToken;
    this.base = trustedBase(base);
  }
  base;
  async headers(extra) {
    const token = await this.getToken();
    if (!token)
      throw new WorkspaceError("Please sign in again to continue.", 401);
    const headers = new Headers(extra);
    headers.set("Authorization", "Bearer " + token);
    return headers;
  }
  async request(path, options) {
    if (!path.startsWith("/api/v1/") || path.includes("..") || path.includes("\\"))
      throw new WorkspaceError("Invalid workspace route.");
    return {
      url: this.base + path,
      options: {
        ...options,
        headers: await this.headers(options.headers),
        credentials: "omit",
        redirect: "error",
        cache: "no-store"
      }
    };
  }
  async response(path, options = {}, timeout = 2e4) {
    const request = await this.request(path, options);
    const response = await fetchWithTimeout(
      request.url,
      request.options,
      timeout
    );
    await assertSuccessfulResponse(response);
    return response;
  }
  async json(path, options = {}) {
    return (await this.response(path, options)).json();
  }
  async stream(path, options, timeout, consume) {
    const request = await this.request(path, options);
    return consumeResponseWithTimeout(
      request.url,
      request.options,
      timeout,
      async (response, signal) => {
        await assertSuccessfulResponse(response, signal);
        return consume(response, signal);
      }
    );
  }
};
async function assertSuccessfulResponse(response, signal) {
  if (response.ok) return;
  const body = await response.json().catch(() => null);
  signal?.throwIfAborted();
  throw new WorkspaceError(
    typeof body?.error?.message === "string" ? body.error.message : "Your workspace could not be reached. Please try again.",
    response.status,
    typeof body?.error?.code === "string" ? body.error.code : void 0
  );
}

// ../../packages/coworker-client/src/endpoints/workspace.ts
var workspaceEndpoints = {
  runtimeManifest(signal) {
    return this[transportKey].json("/api/v1/runtime-manifest", { signal });
  },
  workspaceManifest(signal) {
    return this[transportKey].json(
      "/api/v1/workspace-manifest",
      { signal }
    );
  },
  savePreferences(value) {
    return this[transportKey].json("/api/v1/preferences", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(value)
    });
  },
  me(signal) {
    return this[transportKey].json("/api/v1/me", { signal });
  },
  skills(signal) {
    return this[transportKey].json("/api/v1/skills", { signal });
  }
};

// ../../packages/coworker-client/src/endpoints/conversation-reply-stream.ts
async function readConversationReply(response, onUpdate, signal) {
  signal.throwIfAborted();
  if (!response.headers.get("content-type")?.toLowerCase().includes("text/event-stream") || !response.body) {
    throw new WorkspaceError(
      "The AI reply stream is unavailable. Check the reply again."
    );
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let current = null;
  let final = null;
  let replyBytes = 0;
  const processFrame = (frame) => {
    let event = "message";
    const data = [];
    for (const line of frame.split("\n")) {
      if (line.startsWith(":")) continue;
      if (line.startsWith("event:")) event = line.slice(6).trim();
      else if (line.startsWith("data:"))
        data.push(line.slice(5).replace(/^ /, ""));
    }
    if (!data.length || event === "keepalive") return;
    let value;
    try {
      value = JSON.parse(data.join("\n"));
    } catch {
      throw new WorkspaceError(
        "The AI reply stream contained an invalid event."
      );
    }
    if (event === "snapshot" || event === "final") {
      if (!value || typeof value !== "object")
        throw new WorkspaceError(
          "The AI reply stream contained an invalid reply."
        );
      const reply = value;
      if (!["generating", "completed", "failed", "interrupted"].includes(
        reply.state
      ) || typeof reply.text !== "string" || reply.error !== void 0 && reply.error !== null && typeof reply.error !== "string") {
        throw new WorkspaceError(
          "The AI reply stream contained an invalid reply."
        );
      }
      if (reply.sources !== void 0 && (!Array.isArray(reply.sources) || reply.sources.length > 5 || reply.sources.some(
        (source) => !source || typeof source !== "object" || !/^src-[1-5]$/.test(source.source_id) || typeof source.label !== "string" || source.label.length > 160 || !["document_version", "artifact"].includes(source.resource_type)
      ) || new Set(reply.sources.map((source) => source.source_id)).size !== reply.sources.length))
        throw new WorkspaceError(
          "The AI reply contains invalid source references."
        );
      replyBytes = new TextEncoder().encode(reply.text).length;
      if (replyBytes > 16e3)
        throw new WorkspaceError("The AI reply exceeded the allowed size.");
      if (event === "final" && reply.state === "generating") {
        throw new WorkspaceError(
          "The AI reply stream ended before completion."
        );
      }
      current = reply;
      if (event === "final") final = reply;
      onUpdate(reply);
      return;
    }
    if (event === "delta") {
      if (!value || typeof value !== "object" || typeof value.delta !== "string" || !current || current.state !== "generating") {
        throw new WorkspaceError(
          "The AI reply stream contained an unexpected text delta."
        );
      }
      const delta = value.delta;
      replyBytes += new TextEncoder().encode(delta).length;
      if (replyBytes > 16e3)
        throw new WorkspaceError("The AI reply exceeded the allowed size.");
      current = { ...current, text: current.text + delta };
      onUpdate(current);
      return;
    }
    if (event === "error") {
      const message = value && typeof value === "object" && typeof value.error === "string" ? value.error : "The AI reply could not be completed.";
      throw new WorkspaceError(message);
    }
  };
  try {
    for (; ; ) {
      const { value, done } = await reader.read();
      signal.throwIfAborted();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      buffer = buffer.replace(/\r\n/g, "\n");
      let boundary;
      while ((boundary = buffer.indexOf("\n\n")) >= 0) {
        signal.throwIfAborted();
        const frame = buffer.slice(0, boundary);
        if (frame.length > 65536)
          throw new WorkspaceError("The AI reply stream event was too large.");
        processFrame(frame);
        buffer = buffer.slice(boundary + 2);
      }
      if (buffer.length > 65536)
        throw new WorkspaceError("The AI reply stream event was too large.");
    }
    buffer += decoder.decode();
    if (buffer.trim()) processFrame(buffer);
    if (!current)
      throw new WorkspaceError("The AI reply stream ended without a reply.");
    return final ?? current;
  } finally {
    try {
      await reader.cancel();
    } catch {
    }
    reader.releaseLock();
  }
}

// ../../packages/coworker-client/src/validation.ts
function sourceLink(value) {
  if (!value || value.length > 2048 || /[\s\\\x00-\x1f\x7f]/.test(value))
    return;
  try {
    if (/[\x00-\x1f\x7f\\]/.test(decodeURIComponent(value))) return;
    const url = new URL(value);
    if (!["https:", "http:"].includes(url.protocol) || url.username || url.password || url.port || !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{1,62}$/.test(
      url.hostname
    ) || /\.(localhost|local|internal|lan|home|invalid|test|onion)$/.test(
      url.hostname
    ))
      return;
    return url.href;
  } catch {
    return;
  }
}
var identifier = (value) => {
  if (!/^[a-f0-9-]{36}$/i.test(value))
    throw new WorkspaceError("This workspace item is invalid.");
  return value;
};
var digestIdentifier = (value) => {
  if (!/^[a-f0-9]{64}$/.test(value))
    throw new WorkspaceError("This suggestion is invalid.");
  return value;
};
var codeReviewRequestKey = (value) => {
  if (!/^[A-Za-z0-9_.:-]{8,110}$/.test(value))
    throw new WorkspaceError("The model review request key is invalid.");
  return value;
};

// ../../packages/coworker-client/src/endpoints/conversations.ts
var conversationsEndpoints = {
  async replyToConversationMessageStream(id, messageId, sequence, onUpdate, signal, projectId) {
    return this[transportKey].stream(
      `/api/v1/conversations/${identifier(id)}/messages/${identifier(messageId)}/reply/stream`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "text/event-stream"
        },
        signal,
        body: JSON.stringify({
          expected_sequence: sequence,
          ...projectId ? { project_id: identifier(projectId) } : {}
        })
      },
      75e3,
      (response, streamSignal) => readConversationReply(response, onUpdate, streamSignal)
    );
  },
  async replyToConversationMessage(id, messageId, sequence, signal, projectId) {
    return (await this[transportKey].response(
      `/api/v1/conversations/${identifier(id)}/messages/${identifier(messageId)}/reply`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal,
        body: JSON.stringify({
          expected_sequence: sequence,
          ...projectId ? { project_id: identifier(projectId) } : {}
        })
      },
      75e3
    )).json();
  },
  conversations(signal) {
    return this[transportKey].json(
      "/api/v1/conversations",
      { signal }
    );
  },
  conversation(id, signal) {
    return this[transportKey].json(
      `/api/v1/conversations/${identifier(id)}`,
      { signal }
    );
  },
  createConversation(title, key) {
    return this[transportKey].json(
      "/api/v1/conversations",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": key },
        body: JSON.stringify({ title })
      }
    );
  },
  renameConversation(id, title, expectedUpdatedAt) {
    return this[transportKey].json(
      `/api/v1/conversations/${identifier(id)}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, expected_updated_at: expectedUpdatedAt })
      }
    );
  },
  conversationMessages(id, signal) {
    return this[transportKey].json(`/api/v1/conversations/${identifier(id)}/messages`, { signal });
  },
  async conversationHistory(id, signal) {
    const items = [];
    let cursor = 0;
    for (let page = 0; page < 20; page += 1) {
      const batch = await this[transportKey].json(
        `/api/v1/conversations/${identifier(id)}/messages?after=${cursor}&limit=100`,
        { signal }
      );
      items.push(...batch.items);
      if (batch.items.length < 100)
        return { items, next_cursor: batch.next_cursor };
      if (batch.next_cursor <= cursor)
        throw new WorkspaceError("Conversation pagination did not advance.");
      cursor = batch.next_cursor;
    }
    return { items, next_cursor: cursor };
  },
  appendConversationMessage(id, text, key, selectedResourceIds = []) {
    return this[transportKey].json(
      `/api/v1/conversations/${identifier(id)}/messages`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          client_request_key: key,
          selected_resource_ids: selectedResourceIds
        })
      }
    );
  },
  proposeConversationTaskBrief(id, messageId, sequence, projectId) {
    return this[transportKey].json(
      "/api/v1/conversations/" + identifier(id) + "/messages/" + identifier(messageId) + "/task-brief/propose",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          expected_sequence: sequence,
          ...projectId ? { project_id: identifier(projectId) } : {}
        })
      }
    );
  },
  previewConversationTaskBrief(id, messageId, sequence, brief, projectId, memoryPins) {
    return this[transportKey].json(
      "/api/v1/conversations/" + identifier(id) + "/messages/" + identifier(messageId) + "/task-brief/preview",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          expected_sequence: sequence,
          brief,
          ...projectId ? { project_id: identifier(projectId) } : {},
          ...memoryPins !== void 0 ? { memory_pins: memoryPins } : {}
        })
      }
    );
  },
  dispatchConversationMessage(id, messageId, sequence, projectId, memoryPins, reviewedBrief, canonicalDigest) {
    return this[transportKey].json(
      `/api/v1/conversations/${identifier(id)}/messages/${identifier(messageId)}/dispatch`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          expected_sequence: sequence,
          output_language: reviewedBrief?.output_language ?? "auto",
          ...projectId ? { project_id: identifier(projectId) } : {},
          ...memoryPins !== void 0 ? { memory_pins: memoryPins } : {},
          ...reviewedBrief && canonicalDigest ? {
            reviewed_brief: reviewedBrief,
            expected_digest: canonicalDigest
          } : {}
        })
      }
    );
  },
  steerConversationAgent(id, messageId, sequence, expectedSteeringRevision, instruction) {
    return this[transportKey].json(
      `/api/v1/conversations/${identifier(id)}/messages/${identifier(messageId)}/steer`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          expected_sequence: sequence,
          expected_steering_revision: expectedSteeringRevision,
          instruction
        })
      }
    );
  },
  cancelConversationAgent(id, messageId, sequence, eventSequence) {
    return this[transportKey].json(
      `/api/v1/conversations/${identifier(id)}/messages/${identifier(messageId)}/cancel`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          expected_sequence: sequence,
          expected_event_sequence: eventSequence
        })
      }
    );
  },
  conversationActivity(id, signal, after, limit = 50) {
    const query = after === void 0 ? "" : `?after=${encodeURIComponent(after)}&limit=${limit}`;
    return this[transportKey].json(
      `/api/v1/conversations/${identifier(id)}/activity${query}`,
      { signal }
    );
  },
  async conversationActivityHistory(id, signal) {
    const items = [];
    let cursor = "start";
    for (let page = 0; page < 20; page += 1) {
      const result = await this.conversationActivity(id, signal, cursor, 100);
      items.push(...result.items);
      if (!result.has_more)
        return { items, message_sequence: result.message_sequence };
      if (result.next_cursor === cursor) {
        throw new WorkspaceError(
          "Conversation activity pagination did not advance."
        );
      }
      cursor = result.next_cursor;
    }
    throw new WorkspaceError(
      "Conversation activity exceeds the supported page limit."
    );
  },
  deleteConversation(id) {
    return this[transportKey].json(
      `/api/v1/conversations/${identifier(id)}`,
      { method: "DELETE" }
    );
  }
};

// ../../packages/coworker-client/src/endpoints/projects.ts
var projectsEndpoints = {
  projects(signal) {
    return this[transportKey].json(
      "/api/v1/projects",
      { signal }
    );
  },
  project(id, signal) {
    return this[transportKey].json(
      `/api/v1/projects/${identifier(id)}`,
      { signal }
    );
  },
  createProject(name, description, key) {
    return this[transportKey].json("/api/v1/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": key },
      body: JSON.stringify({ name, description })
    });
  },
  editProject(id, name, description, revision) {
    return this[transportKey].json(
      `/api/v1/projects/${identifier(id)}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          description,
          expected_revision: revision
        })
      }
    );
  },
  linkProjectResource(id, resourceType, resourceId, revision) {
    return this[transportKey].json(
      `/api/v1/projects/${identifier(id)}/resources`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resource_type: resourceType,
          resource_id: identifier(resourceId),
          expected_revision: revision
        })
      }
    );
  },
  unlinkProjectResource(id, resourceType, resourceId, revision) {
    return this[transportKey].json(
      `/api/v1/projects/${identifier(id)}/resources/${resourceType}/${identifier(resourceId)}`,
      {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expected_revision: revision })
      }
    );
  },
  deleteProject(id, revision) {
    return this[transportKey].json(
      `/api/v1/projects/${identifier(id)}`,
      {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expected_revision: revision })
      }
    );
  }
};

// ../../packages/coworker-client/src/endpoints/fly.ts
var flyEndpoints = {
  flyCodeStatus(signal) {
    return this[transportKey].json("/api/v1/fly/code/status", {
      signal
    });
  },
  flyWorkspace(projectId, signal) {
    return this[transportKey].json(
      `/api/v1/projects/${identifier(projectId)}/fly/workspace`,
      { signal }
    );
  },
  syncFlyWorkspace(projectId, payload) {
    return this[transportKey].json(`/api/v1/projects/${identifier(projectId)}/fly/workspace`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  },
  flyPatchProposals(projectId, signal) {
    return this[transportKey].json(
      `/api/v1/projects/${identifier(projectId)}/fly/patch-proposals`,
      { signal }
    );
  },
  generateFlyPatch(projectId, revision, instruction, key) {
    return this[transportKey].response(
      `/api/v1/projects/${identifier(projectId)}/fly/patch-proposals/generate`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": codeReviewRequestKey(key)
        },
        body: JSON.stringify({ expected_revision: revision, instruction })
      },
      75e3
    ).then((response) => response.json());
  },
  flyPatchProposal(projectId, proposalId, signal) {
    return this[transportKey].json(
      `/api/v1/projects/${identifier(projectId)}/fly/patch-proposals/${identifier(proposalId)}`,
      { signal }
    );
  },
  reviewFlyPatch(projectId, proposalId, digest, decision) {
    return this[transportKey].json(
      `/api/v1/projects/${identifier(projectId)}/fly/patch-proposals/${identifier(proposalId)}/review`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          review_sha256: digestIdentifier(digest),
          decision
        })
      }
    );
  },
  applyFlyPatch(projectId, proposalId, digest) {
    return this[transportKey].json(
      `/api/v1/projects/${identifier(projectId)}/fly/patch-proposals/${identifier(proposalId)}/apply`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ review_sha256: digestIdentifier(digest) })
      }
    );
  },
  flyRepositoryTests(projectId, signal) {
    return this[transportKey].json(
      `/api/v1/projects/${identifier(projectId)}/fly/tests`,
      { signal }
    );
  },
  flyRepositoryTest(projectId, executionId, signal) {
    return this[transportKey].json(
      `/api/v1/projects/${identifier(projectId)}/fly/tests/${identifier(executionId)}`,
      { signal }
    );
  },
  runFlyRepositoryTests(projectId, revision, key, proposalId, options) {
    return this[transportKey].json(
      `/api/v1/projects/${identifier(projectId)}/fly/tests`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": codeReviewRequestKey(key)
        },
        body: JSON.stringify({
          expected_revision: revision,
          ...proposalId ? { patch_proposal_id: identifier(proposalId) } : {},
          ...options ? {
            profile: options.profile,
            ...options.case_manifest_path ? { case_manifest_path: options.case_manifest_path } : {}
          } : {}
        })
      }
    );
  },
  cancelFlyRepositoryTest(projectId, executionId) {
    return this[transportKey].json(
      `/api/v1/projects/${identifier(projectId)}/fly/tests/${identifier(executionId)}`,
      { method: "DELETE" }
    );
  },
  generateFlyRepair(projectId, executionId, key) {
    return this[transportKey].response(
      `/api/v1/projects/${identifier(projectId)}/fly/tests/${identifier(executionId)}/repair`,
      {
        method: "POST",
        headers: { "Idempotency-Key": codeReviewRequestKey(key) }
      },
      75e3
    ).then((response) => response.json());
  }
};

// ../../packages/coworker-client/src/endpoints/github.ts
var githubEndpoints = {
  githubStatus(signal) {
    return this[transportKey].json("/api/v1/github/status", {
      signal
    });
  },
  githubStart(projectId) {
    return this[transportKey].json(`/api/v1/projects/${identifier(projectId)}/github/connect/start`, {
      method: "POST"
    });
  },
  githubFinishOAuth(code, state) {
    return this[transportKey].json("/api/v1/github/connect/finish", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, state })
    });
  },
  githubCompleteInstall(state, installationId) {
    return this[transportKey].json("/api/v1/github/connect/complete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ state, installation_id: installationId })
    });
  },
  githubInstallations(signal) {
    return this[transportKey].json(
      "/api/v1/github/installations",
      { signal }
    );
  },
  githubRepositories(installationRecordId, signal) {
    return this[transportKey].json(
      `/api/v1/github/installations/${identifier(installationRecordId)}/repositories`,
      { signal }
    );
  },
  githubRepository(projectId, signal) {
    return this[transportKey].json(`/api/v1/projects/${identifier(projectId)}/github/repository`, {
      signal
    });
  },
  githubBindRepository(projectId, installationRecordId, repositoryId, expectedRevision) {
    return this[transportKey].json(
      `/api/v1/projects/${identifier(projectId)}/github/repository`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          installation_record_id: identifier(installationRecordId),
          repository_id: repositoryId,
          expected_revision: expectedRevision
        })
      }
    );
  },
  githubDisconnectRepository(projectId) {
    return this[transportKey].json(
      `/api/v1/projects/${identifier(projectId)}/github/repository`,
      { method: "DELETE" }
    );
  },
  githubDisconnectInstallation(installationRecordId) {
    return this[transportKey].json(
      `/api/v1/github/installations/${identifier(installationRecordId)}`,
      { method: "DELETE" }
    );
  },
  githubRepositoryTree(projectId, signal) {
    return this[transportKey].json(
      `/api/v1/projects/${identifier(projectId)}/github/repository/tree`,
      { signal }
    );
  },
  githubRepositoryFile(projectId, path, commitSha, signal) {
    return this[transportKey].json(
      `/api/v1/projects/${identifier(projectId)}/github/repository/file?path=${encodeURIComponent(path)}&commit_sha=${encodeURIComponent(commitSha)}`,
      { signal }
    );
  }
};

// ../../packages/coworker-client/src/endpoints/connections.ts
var connectionsEndpoints = {
  connections(signal) {
    return this[transportKey].json("/api/v1/connections", { signal });
  },
  connectGoogle(capability) {
    return this[transportKey].json("/api/v1/connections/google/start", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ capability })
    });
  },
  finishGoogle(code, state) {
    return this[transportKey].response(
      "/api/v1/connections/google/finish",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, state })
      },
      45e3
    ).then((response) => response.json());
  },
  connectMicrosoft(capability) {
    return this[transportKey].json("/api/v1/connections/microsoft/start", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ capability })
    });
  },
  finishMicrosoft(code, state) {
    return this[transportKey].response(
      "/api/v1/connections/microsoft/finish",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, state })
      },
      45e3
    ).then((response) => response.json());
  },
  connectLinkedIn() {
    return this[transportKey].json("/api/v1/connections/linkedin/start", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ capability: "social" })
    });
  },
  finishLinkedIn(code, state) {
    return this[transportKey].response(
      "/api/v1/connections/linkedin/finish",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, state })
      },
      45e3
    ).then((response) => response.json());
  },
  disconnect(id) {
    return this[transportKey].json(
      `/api/v1/connections/${identifier(id)}`,
      { method: "DELETE" }
    );
  },
  connectorReadGrants(signal) {
    return this[transportKey].json("/api/v1/connector-read-grants", { signal });
  },
  createConnectorReadGrant(connectionId, expiresAt, key) {
    return this[transportKey].json(
      "/api/v1/connector-read-grants",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": key },
        body: JSON.stringify({
          connection_id: identifier(connectionId),
          purpose: "agent_context",
          destination: "planner_context",
          expires_at: expiresAt
        })
      }
    );
  },
  revokeConnectorReadGrant(id) {
    return this[transportKey].json(
      `/api/v1/connector-read-grants/${identifier(id)}`,
      { method: "DELETE" }
    );
  },
  syncConnectorReadGrant(id, forceFull = false) {
    return this[transportKey].response(
      `/api/v1/connector-read-grants/${identifier(id)}/sync`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ force_full: forceFull, max_items: 30 })
      },
      65e3
    ).then(
      (response) => response.json()
    );
  },
  subscribeConnectorReadGrant(id) {
    return this[transportKey].json(
      `/api/v1/connector-read-grants/${identifier(id)}/subscribe`,
      { method: "POST" }
    );
  },
  connectorReadSubscription(id, signal) {
    return this[transportKey].json(`/api/v1/connector-read-grants/${identifier(id)}/subscription`, {
      signal
    });
  }
};

// ../../packages/coworker-client/src/endpoints/browser.ts
var browserEndpoints = {
  browserSessions(signal) {
    return this[transportKey].json("/api/v1/browser-sessions", { signal });
  },
  browserSession(id, signal) {
    return this[transportKey].json(
      `/api/v1/browser-sessions/${identifier(id)}`,
      { signal }
    );
  },
  createBrowserSession(purpose, startUrl, key) {
    return this[transportKey].json("/api/v1/browser-sessions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": key },
      body: JSON.stringify({ purpose, start_url: startUrl })
    });
  },
  browserCommands(id, signal) {
    return this[transportKey].json(
      `/api/v1/browser-sessions/${identifier(id)}/commands`,
      { signal }
    );
  },
  navigateBrowser(id, url) {
    return this[transportKey].json(
      `/api/v1/browser-sessions/${identifier(id)}/navigate`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url })
      }
    );
  },
  prepareBrowserForm(id, url, fields) {
    return this[transportKey].json(
      `/api/v1/browser-sessions/${identifier(id)}/prepare-form`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, fields })
      }
    );
  },
  requestBrowserTakeover(id, reason) {
    return this[transportKey].json(
      `/api/v1/browser-sessions/${identifier(id)}/takeover`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason })
      }
    );
  },
  prepareBrowserTakeoverInput(id, input) {
    return this[transportKey].json(
      `/api/v1/browser-sessions/${identifier(id)}/takeover-input`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input)
      }
    );
  },
  requestBrowserTakeoverFrame(id) {
    return this[transportKey].json(
      `/api/v1/browser-sessions/${identifier(id)}/takeover-frame`,
      { method: "POST" }
    );
  },
  browserTakeoverFrame(id, signal) {
    return this[transportKey].response(`/api/v1/browser-sessions/${identifier(id)}/takeover-frame`, {
      signal
    }).then((response) => response.blob());
  },
  interactBrowserTakeover(id, input) {
    return this[transportKey].json(
      `/api/v1/browser-sessions/${identifier(id)}/takeover-interaction`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input)
      }
    );
  },
  resumeBrowser(id) {
    return this[transportKey].json(
      `/api/v1/browser-sessions/${identifier(id)}/resume`,
      { method: "POST" }
    );
  },
  cancelBrowser(id) {
    return this[transportKey].json(
      `/api/v1/browser-sessions/${identifier(id)}`,
      { method: "DELETE" }
    );
  }
};

// ../../packages/coworker-client/src/endpoints/sandbox.ts
var sandboxEndpoints = {
  sandboxSessions(signal) {
    return this[transportKey].json("/api/v1/sandbox-sessions", { signal });
  },
  sandboxSession(id, signal) {
    return this[transportKey].json(
      `/api/v1/sandbox-sessions/${identifier(id)}`,
      { signal }
    );
  },
  createSandboxSession(purpose, key) {
    return this[transportKey].json("/api/v1/sandbox-sessions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": key },
      body: JSON.stringify({ purpose, runtime: "python311" })
    });
  },
  sandboxExecutions(id, signal) {
    return this[transportKey].json(
      `/api/v1/sandbox-sessions/${identifier(id)}/executions`,
      { signal }
    );
  },
  runSandbox(id, source) {
    return this[transportKey].json(
      `/api/v1/sandbox-sessions/${identifier(id)}/executions`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source })
      }
    );
  },
  cancelSandbox(id) {
    return this[transportKey].json(
      `/api/v1/sandbox-sessions/${identifier(id)}`,
      { method: "DELETE" }
    );
  },
  sandboxPreview(id) {
    return this[transportKey].json(
      `/api/v1/sandbox-artifacts/${identifier(id)}/preview-url`
    );
  }
};

// ../../packages/coworker-client/src/endpoints/actions.ts
var actionsEndpoints = {
  actionRecipients(signal) {
    return this[transportKey].json("/api/v1/action-recipients", { signal });
  },
  createActionRecipient(name, email) {
    return this[transportKey].json(
      "/api/v1/action-recipients",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email })
      }
    );
  },
  updateActionRecipient(id, name, email) {
    return this[transportKey].json(
      `/api/v1/action-recipients/${identifier(id)}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email })
      }
    );
  },
  deleteActionRecipient(id) {
    return this[transportKey].json(
      `/api/v1/action-recipients/${identifier(id)}`,
      { method: "DELETE" }
    );
  },
  actionArtifacts(signal) {
    return this[transportKey].json("/api/v1/artifacts", { signal });
  },
  actions(signal) {
    return this[transportKey].json(
      "/api/v1/actions",
      { signal }
    );
  },
  action(id, signal) {
    return this[transportKey].json(
      `/api/v1/actions/${identifier(id)}`,
      { signal }
    );
  },
  prepareAction(input, key) {
    return this[transportKey].json("/api/v1/actions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": key },
      body: JSON.stringify(input)
    });
  },
  approveAction(action) {
    return this[transportKey].json(
      `/api/v1/actions/${identifier(action.id)}/approve`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ preview_hash: action.preview_hash })
      }
    );
  },
  cancelAction(id) {
    return this[transportKey].json(
      `/api/v1/actions/${identifier(id)}/cancel`,
      { method: "POST" }
    );
  },
  reconcileAction(id) {
    return this[transportKey].response(
      `/api/v1/actions/${identifier(id)}/reconcile`,
      { method: "POST" },
      65e3
    ).then((response) => response.json());
  }
};

// ../../packages/coworker-client/src/endpoints/transactions.ts
var transactionsEndpoints = {
  createRestaurantReservation(input, key) {
    return this[transportKey].json(
      "/api/v1/restaurant-reservations",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": key },
        body: JSON.stringify(input)
      }
    );
  },
  restaurantReservation(id, signal) {
    return this[transportKey].json(
      `/api/v1/restaurant-reservations/${identifier(id)}`,
      { signal }
    );
  },
  prepareRestaurantReservationAction(id, revision, termsSha256) {
    return this[transportKey].json(`/api/v1/restaurant-reservations/${identifier(id)}/prepare-action`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        expected_revision: revision,
        terms_sha256: digestIdentifier(termsSha256)
      })
    });
  },
  transactions(signal) {
    return this[transportKey].json("/api/v1/transactions", { signal });
  },
  transaction(id, signal) {
    return this[transportKey].json(
      `/api/v1/transactions/${identifier(id)}`,
      { signal }
    );
  },
  createTransaction(input, key) {
    return this[transportKey].json("/api/v1/transactions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": key },
      body: JSON.stringify(input)
    });
  },
  replaceTransactionTerms(id, revision, input) {
    return this[transportKey].json(`/api/v1/transactions/${identifier(id)}/terms`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ expected_revision: revision, ...input })
    });
  },
  startTransactionReview(id, revision) {
    return this[transportKey].json(
      `/api/v1/transactions/${identifier(id)}/review`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expected_revision: revision })
      }
    );
  },
  confirmTransactionReview(id, revision, termsSha256) {
    return this[transportKey].json(`/api/v1/transactions/${identifier(id)}/review/confirm`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        expected_revision: revision,
        terms_sha256: digestIdentifier(termsSha256)
      })
    });
  },
  cancelTransaction(id, revision) {
    return this[transportKey].json(
      `/api/v1/transactions/${identifier(id)}/cancel`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expected_revision: revision })
      }
    );
  },
  transactionExecution(id, signal) {
    return this[transportKey].json(
      `/api/v1/transactions/${identifier(id)}/execution`,
      { signal }
    );
  },
  syncTransactionExecution(id) {
    return this[transportKey].json(`/api/v1/transactions/${identifier(id)}/execution/sync`, {
      method: "POST"
    });
  },
  reconcileTransaction(id) {
    return this[transportKey].response(
      `/api/v1/transactions/${identifier(id)}/reconcile`,
      { method: "POST" },
      65e3
    ).then(
      (response) => response.json()
    );
  }
};

// ../../packages/coworker-client/src/endpoints/negotiations.ts
var negotiationsEndpoints = {
  negotiations(signal) {
    return this[transportKey].json("/api/v1/negotiations", { signal });
  },
  negotiation(id, signal) {
    return this[transportKey].json(
      `/api/v1/negotiations/${identifier(id)}`,
      { signal }
    );
  },
  createNegotiation(input, key) {
    return this[transportKey].json("/api/v1/negotiations", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": key },
      body: JSON.stringify(input)
    });
  },
  updateNegotiation(id, revision, input) {
    return this[transportKey].json(
      `/api/v1/negotiations/${identifier(id)}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expected_revision: revision, ...input })
      }
    );
  },
  transitionNegotiation(id, revision, state) {
    return this[transportKey].json(
      `/api/v1/negotiations/${identifier(id)}/transition`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expected_revision: revision, state })
      }
    );
  },
  appendNegotiationOffer(id, input, key) {
    return this[transportKey].json(
      `/api/v1/negotiations/${identifier(id)}/offers`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": key },
        body: JSON.stringify(input)
      }
    );
  },
  generateNegotiationProposal(id, revision, kind, outputLanguage, key) {
    return this[transportKey].json(
      `/api/v1/negotiations/${identifier(id)}/proposals`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": key },
        body: JSON.stringify({
          expected_revision: revision,
          kind,
          output_language: outputLanguage
        })
      }
    );
  },
  dismissNegotiationProposal(caseId, proposal) {
    return this[transportKey].json(
      `/api/v1/negotiations/${identifier(caseId)}/proposals/${identifier(proposal.id)}/dismiss`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ proposal_hash: proposal.proposal_hash })
      }
    );
  },
  promoteNegotiationProposal(caseId, proposal) {
    return this[transportKey].json(
      `/api/v1/negotiations/${identifier(caseId)}/proposals/${identifier(proposal.id)}/promote`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ proposal_hash: proposal.proposal_hash })
      }
    );
  },
  recordConfirmedNegotiationSend(caseId, proposal) {
    return this[transportKey].json(
      `/api/v1/negotiations/${identifier(caseId)}/proposals/${identifier(proposal.id)}/record-confirmed-send`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ proposal_hash: proposal.proposal_hash })
      }
    );
  }
};

// ../../packages/coworker-client/src/endpoints/goals.ts
var goalsEndpoints = {
  goals(signal) {
    return this[transportKey].json(
      "/api/v1/goals",
      { signal }
    );
  },
  personalSuggestionPreferences(signal) {
    return this[transportKey].json(
      "/api/v1/personal-suggestion-preferences",
      { signal }
    );
  },
  savePersonalSuggestionPreferences(enabled, deliveryEnabled = false, eventDeliveryEnabled = false, eventTimezone = "UTC") {
    return this[transportKey].json(
      "/api/v1/personal-suggestion-preferences",
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enabled,
          delivery_enabled: deliveryEnabled,
          event_delivery_enabled: eventDeliveryEnabled,
          event_timezone: eventTimezone
        })
      }
    );
  },
  personalSuggestions(signal) {
    return this[transportKey].json("/api/v1/personal-suggestions", { signal });
  },
  rankPersonalSuggestions() {
    return this[transportKey].json("/api/v1/personal-suggestions/rank", { method: "POST" });
  },
  dismissPersonalSuggestion(id) {
    return this[transportKey].json(
      `/api/v1/personal-suggestions/${digestIdentifier(id)}/dismiss`,
      { method: "POST" }
    );
  },
  goal(id, signal) {
    return this[transportKey].json(
      `/api/v1/goals/${identifier(id)}`,
      { signal }
    );
  },
  createGoal(input, key) {
    return this[transportKey].json("/api/v1/goals", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": key },
      body: JSON.stringify(input)
    });
  },
  updateGoal(id, revision, input) {
    return this[transportKey].json(
      `/api/v1/goals/${identifier(id)}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expected_revision: revision, ...input })
      }
    );
  },
  transitionGoal(id, revision, action) {
    return this[transportKey].json(
      `/api/v1/goals/${identifier(id)}/${action}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expected_revision: revision })
      }
    );
  },
  runGoal(id, revision, outputLanguage, key) {
    return this[transportKey].json(
      `/api/v1/goals/${identifier(id)}/run`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": key },
        body: JSON.stringify({
          expected_revision: revision,
          output_language: outputLanguage
        })
      }
    );
  }
};

// ../../packages/coworker-client/src/endpoints/automations.ts
var automationsEndpoints = {
  automations(signal) {
    return this[transportKey].json("/api/v1/automations", { signal });
  },
  createAutomation(input, key) {
    return this[transportKey].json("/api/v1/automations", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": key },
      body: JSON.stringify(input)
    });
  },
  updateAutomation(id, revision, input) {
    return this[transportKey].json(
      `/api/v1/automations/${identifier(id)}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expected_revision: revision, ...input })
      }
    );
  },
  automationHistory(id, signal) {
    return this[transportKey].json(
      `/api/v1/automations/${identifier(id)}/history`,
      { signal }
    );
  },
  transitionAutomation(id, revision, action) {
    return this[transportKey].json(
      `/api/v1/automations/${identifier(id)}/${action}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expected_revision: revision })
      }
    );
  }
};

// ../../packages/coworker-client/src/endpoints/notifications.ts
var notificationsEndpoints = {
  notificationPreferences(signal) {
    return this[transportKey].json(
      "/api/v1/notification-preferences",
      { signal }
    );
  },
  saveNotificationPreferences(value) {
    return this[transportKey].json(
      "/api/v1/notification-preferences",
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(value)
      }
    );
  },
  browserPushConfig(signal) {
    return this[transportKey].json(
      "/api/v1/browser-push/config",
      { signal }
    );
  },
  saveBrowserPushSubscription(value) {
    return this[transportKey].json("/api/v1/browser-push/subscriptions", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(value)
    });
  },
  browserPushSubscriptionStatus(endpoint, signal) {
    return this[transportKey].json(
      "/api/v1/browser-push/subscriptions/status",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ endpoint }),
        signal
      }
    );
  },
  deactivateBrowserPushSubscription(endpoint) {
    return this[transportKey].json(
      "/api/v1/browser-push/subscriptions/deactivate",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ endpoint })
      }
    );
  },
  notifications(signal) {
    return this[transportKey].json("/api/v1/notifications", { signal });
  },
  notificationDigests(signal) {
    return this[transportKey].json("/api/v1/notification-digests", { signal });
  },
  readNotificationDigest(id, notificationIds) {
    return this[transportKey].json(`/api/v1/notification-digests/${digestIdentifier(id)}/read`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ notification_ids: notificationIds })
    });
  },
  readNotification(id) {
    return this[transportKey].json(`/api/v1/notifications/${identifier(id)}/read`, { method: "POST" });
  }
};

// ../../packages/coworker-client/src/endpoints/memory.ts
var memoryEndpoints = {
  memory(signal) {
    return this[transportKey].json("/api/v1/memory", { signal });
  },
  updateMemoryFact(id, value, language, expectedVersion, expiresAt) {
    return this[transportKey].json(
      `/api/v1/memory/${identifier(id)}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          value,
          language,
          expected_version: expectedVersion,
          expires_at: expiresAt
        })
      }
    );
  },
  deleteMemoryFact(id) {
    return this[transportKey].json(
      `/api/v1/memory/${identifier(id)}`,
      { method: "DELETE" }
    );
  },
  memoryProposals(signal) {
    return this[transportKey].json("/api/v1/memory-proposals", { signal });
  },
  acceptMemoryProposal(id) {
    return this[transportKey].json(`/api/v1/memory-proposals/${identifier(id)}/accept`, { method: "POST" });
  },
  rejectMemoryProposal(id) {
    return this[transportKey].json(
      `/api/v1/memory-proposals/${identifier(id)}/reject`,
      { method: "POST" }
    );
  }
};

// ../../packages/coworker-client/src/endpoints/agents.ts
var agentsEndpoints = {
  reviewableCodeProposals(runId, signal) {
    return this[transportKey].json(`/api/v1/agent-runs/${identifier(runId)}/code-proposals`, { signal });
  },
  async generateModelCodeProposal(runId, key) {
    return this[transportKey].json(
      `/api/v1/agent-runs/${identifier(runId)}/code-proposals/generate`,
      {
        method: "POST",
        headers: { "Idempotency-Key": codeReviewRequestKey(key) }
      }
    );
  },
  codeProposal(runId, proposalId, signal) {
    return this[transportKey].json(
      `/api/v1/agent-runs/${identifier(runId)}/code-proposals/${identifier(proposalId)}`,
      { signal }
    );
  },
  reviewCodeProposal(runId, proposalId, hash, decision, expiresAt) {
    return this[transportKey].json(
      `/api/v1/agent-runs/${identifier(runId)}/code-proposals/${identifier(proposalId)}/review`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          review_sha256: hash,
          decision,
          expires_at: expiresAt
        })
      }
    );
  },
  revokeCodeProposal(runId, proposalId, hash) {
    return this[transportKey].json(
      `/api/v1/agent-runs/${identifier(runId)}/code-proposals/${identifier(proposalId)}/revoke`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ review_sha256: hash })
      }
    );
  },
  agentContext(id, signal) {
    return this[transportKey].json(
      `/api/v1/agent-runs/${identifier(id)}/context`,
      { signal }
    );
  },
  agentTools(signal) {
    return this[transportKey].json(
      "/api/v1/agent-tools",
      { signal }
    );
  },
  agentRuns(signal) {
    return this[transportKey].json("/api/v1/agent-runs", {
      signal
    });
  },
  agentRun(id, signal) {
    return this[transportKey].json(
      `/api/v1/agent-runs/${identifier(id)}`,
      { signal }
    );
  },
  createAgentRun(input, key) {
    return this[transportKey].json("/api/v1/agent-runs", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": key },
      body: JSON.stringify(input)
    });
  },
  cancelAgentRun(id) {
    return this[transportKey].json(
      `/api/v1/agent-runs/${identifier(id)}/cancel`,
      { method: "POST" }
    );
  },
  promoteActionProposal(runId, proposalId, proposalHash, connectionId) {
    return this[transportKey].json(
      `/api/v1/agent-runs/${identifier(runId)}/action-proposals/${identifier(proposalId)}/promote`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          connection_id: identifier(connectionId),
          proposal_hash: proposalHash
        })
      }
    );
  },
  dismissActionProposal(runId, proposalId, proposalHash) {
    return this[transportKey].json(
      `/api/v1/agent-runs/${identifier(runId)}/action-proposals/${identifier(proposalId)}/dismiss`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ proposal_hash: proposalHash })
      }
    );
  }
};

// ../../packages/coworker-client/src/endpoints/documents.ts
var TEXT_ARTIFACT_TYPES = /* @__PURE__ */ new Set(["text/plain", "text/markdown"]);
var MAX_TEXT_ARTIFACT_BYTES = 1024 * 1024;
var MAX_SOURCE_DOCUMENT_BYTES = 8 * 1024 * 1024;
function isTextArtifact(artifact) {
  const mime = artifact.content_type.split(";")[0]?.trim().toLowerCase();
  const extension = artifact.filename.toLowerCase().split(".").pop() ?? "";
  return TEXT_ARTIFACT_TYPES.has(mime ?? "") && ["txt", "md", "markdown"].includes(extension);
}
var documentsEndpoints = {
  documents(signal) {
    return this[transportKey].json(
      "/api/v1/documents",
      { signal }
    );
  },
  deleteDocument(id) {
    return this[transportKey].json(
      `/api/v1/documents/${identifier(id)}`,
      { method: "DELETE" }
    );
  },
  document(id, signal) {
    return this[transportKey].json(
      `/api/v1/documents/${identifier(id)}`,
      { signal }
    );
  },
  artifact(id, signal) {
    return this[transportKey].json(
      `/api/v1/artifacts/${identifier(id)}`,
      { signal }
    );
  },
  async upload(file, idempotencyKey) {
    if (!/\.(txt|docx|pdf|csv|xlsx|pptx)$/i.test(file.name) || file.size < 0 || file.size === 0 && !/\.txt$/i.test(file.name) || file.size > 8 * 1024 * 1024) {
      throw new WorkspaceError(
        "Choose a TXT, DOCX, PDF, CSV, XLSX, or PPTX file up to 8 MB."
      );
    }
    const digest = await crypto.subtle.digest(
      "SHA-256",
      await file.arrayBuffer()
    );
    const sha256 = Array.from(
      new Uint8Array(digest),
      (byte) => byte.toString(16).padStart(2, "0")
    ).join("");
    if (idempotencyKey !== void 0 && !/^[A-Za-z0-9_.:-]{8,128}$/.test(idempotencyKey)) {
      throw new WorkspaceError("The upload request key is invalid.");
    }
    const document2 = await this[transportKey].json(
      "/api/v1/documents",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}
        },
        body: JSON.stringify({
          filename: file.name,
          byte_size: file.size,
          sha256
        })
      }
    );
    return (await this[transportKey].response(
      `/api/v1/documents/${identifier(document2.id)}/content`,
      { method: "PUT", body: file },
      4e4
    )).json();
  },
  /**
   * Read a bounded plain-text source document through the owner-authenticated
   * content route. The server rechecks ownership and object integrity; the
   * browser independently verifies the returned bytes before decoding UTF-8.
   */
  async readTextDocument(source, signal) {
    if (source.kind && source.kind !== "txt" || !source.filename.toLowerCase().endsWith(".txt")) {
      throw new WorkspaceError(
        "Only plain-text TXT files can be opened in the editor."
      );
    }
    if (!Number.isSafeInteger(source.byte_size) || source.byte_size < 0 || source.byte_size > MAX_TEXT_ARTIFACT_BYTES) {
      throw new WorkspaceError(
        "This text file is too large to preview. Download it instead."
      );
    }
    if (!source.sha256 || !/^[a-f0-9]{64}$/i.test(source.sha256)) {
      throw new WorkspaceError(
        "This file is missing a valid integrity checksum."
      );
    }
    const id = identifier(source.id);
    const response = await this[transportKey].response(
      `/api/v1/documents/${id}/content`,
      { signal }
    );
    const bytes = await response.arrayBuffer();
    if (bytes.byteLength !== source.byte_size) {
      throw new WorkspaceError(
        "The downloaded file size does not match its saved metadata."
      );
    }
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    const actual = Array.from(
      new Uint8Array(digest),
      (byte) => byte.toString(16).padStart(2, "0")
    ).join("");
    if (actual !== source.sha256.toLowerCase()) {
      throw new WorkspaceError(
        "The downloaded file failed its integrity check. Upload it again."
      );
    }
    try {
      return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    } catch {
      throw new WorkspaceError(
        "This TXT file is not valid UTF-8 text and cannot be opened safely."
      );
    }
  },
  /** Download a source document through the same-origin owner-authenticated route. */
  async downloadSourceDocument(source, signal) {
    const emptyText = source.filename.toLowerCase().endsWith(".txt") && (!source.kind || source.kind === "txt");
    if (!Number.isSafeInteger(source.byte_size) || source.byte_size < 0 || source.byte_size === 0 && !emptyText || source.byte_size > MAX_SOURCE_DOCUMENT_BYTES) {
      throw new WorkspaceError(
        "This source file exceeds the 8 MB download limit."
      );
    }
    if (source.sha256 && !/^[a-f0-9]{64}$/i.test(source.sha256)) {
      throw new WorkspaceError(
        "This file is missing a valid integrity checksum."
      );
    }
    const id = identifier(source.id);
    const response = await this[transportKey].response(
      `/api/v1/documents/${id}/content`,
      { signal }
    );
    const blob = await response.blob();
    signal?.throwIfAborted();
    if (blob.size !== source.byte_size) {
      throw new WorkspaceError(
        "The downloaded file size does not match its saved metadata."
      );
    }
    const href = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = href;
    anchor.download = source.filename;
    anchor.rel = "noreferrer";
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(href), 1e4);
  },
  async download(artifact, signal) {
    const id = identifier(artifact.id);
    const value = await this[transportKey].json(`/api/v1/artifacts/${id}/download`, { signal });
    signal?.throwIfAborted();
    let href;
    let revoke = false;
    if (value.url) {
      const url = new URL(value.url);
      if (url.protocol !== "https:" || url.username || url.password)
        throw new WorkspaceError("The download link is invalid.");
      href = url.href;
    } else {
      const expected = `/api/v1/artifacts/${id}/content`;
      if (value.content_path !== expected)
        throw new WorkspaceError("The download link is invalid.");
      const blob = await (await this[transportKey].response(expected, { signal })).blob();
      signal?.throwIfAborted();
      href = URL.createObjectURL(blob);
      revoke = true;
    }
    const anchor = document.createElement("a");
    anchor.href = href;
    anchor.download = artifact.filename;
    anchor.rel = "noreferrer";
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    if (revoke) setTimeout(() => URL.revokeObjectURL(href), 1e4);
  },
  /**
   * Read a bounded text artifact through the authenticated owner-scoped API.
   * Signed object-storage URLs are deliberately ignored: the content route
   * rechecks ownership and integrity without exposing a bearer token off-origin.
   */
  async readTextArtifact(artifact, signal) {
    if (!isTextArtifact(artifact))
      throw new WorkspaceError(
        "Only plain-text and Markdown files can be opened in the editor."
      );
    if (!Number.isSafeInteger(artifact.byte_size) || artifact.byte_size < 0 || artifact.byte_size > MAX_TEXT_ARTIFACT_BYTES) {
      throw new WorkspaceError(
        "This text file is too large to preview. Download it instead."
      );
    }
    if (!/^[a-f0-9]{64}$/i.test(artifact.sha256))
      throw new WorkspaceError(
        "This file is missing a valid integrity checksum."
      );
    const id = identifier(artifact.id);
    const expected = `/api/v1/artifacts/${id}/content`;
    const metadata = await this[transportKey].json(`/api/v1/artifacts/${id}/download`, { signal });
    if (metadata.content_path !== null && metadata.content_path !== expected) {
      throw new WorkspaceError(
        "The artifact content route did not match this file."
      );
    }
    if (metadata.url === null && metadata.content_path !== expected) {
      throw new WorkspaceError(
        "The owner-authenticated content route is unavailable for this file."
      );
    }
    if (metadata.url !== null && (typeof metadata.url !== "string" || !metadata.url)) {
      throw new WorkspaceError("The artifact download metadata is invalid.");
    }
    const response = await this[transportKey].response(
      expected,
      { signal },
      25e3
    );
    const expectedMime = artifact.content_type.split(";")[0]?.trim().toLowerCase();
    const responseMime = response.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
    if (!expectedMime || !TEXT_ARTIFACT_TYPES.has(expectedMime) || responseMime !== expectedMime) {
      throw new WorkspaceError(
        "The server returned a different file type. Download it instead."
      );
    }
    const bytes = new Uint8Array(await response.arrayBuffer());
    if (bytes.byteLength !== artifact.byte_size || bytes.byteLength > MAX_TEXT_ARTIFACT_BYTES) {
      throw new WorkspaceError(
        "The text file size did not match its saved metadata."
      );
    }
    if (!globalThis.crypto?.subtle)
      throw new WorkspaceError(
        "This browser cannot verify the file. Download it instead."
      );
    const digest = await globalThis.crypto.subtle.digest("SHA-256", bytes);
    const actualSha256 = Array.from(
      new Uint8Array(digest),
      (byte) => byte.toString(16).padStart(2, "0")
    ).join("");
    if (actualSha256 !== artifact.sha256.toLowerCase()) {
      throw new WorkspaceError(
        "This file failed its integrity check. Download it again."
      );
    }
    try {
      return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    } catch {
      throw new WorkspaceError(
        "This file is not valid UTF-8 text and cannot be previewed."
      );
    }
  }
};

// ../../packages/coworker-client/src/endpoints/tasks.ts
var terminal = (state) => ["completed", "needs_input", "failed", "cancelled"].includes(state);
function parseProgress(frame) {
  const data = frame.split("\n").filter((line) => line.startsWith("data:")).map((line) => line.slice(5).trim()).join("\n");
  if (!data) return null;
  const value = JSON.parse(data);
  if (!Number.isSafeInteger(value.sequence) || value.sequence < 1 || typeof value.message !== "string" || typeof value.phase !== "string" || ![
    "queued",
    "running",
    "cancelling",
    "completed",
    "needs_input",
    "failed",
    "cancelled"
  ].includes(value.state)) {
    throw new WorkspaceError("The progress connection was interrupted.");
  }
  return value;
}
function pause(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }
    const done = () => {
      signal.removeEventListener("abort", cancel);
      resolve();
    };
    const timer = setTimeout(done, ms);
    const cancel = () => {
      clearTimeout(timer);
      signal.removeEventListener("abort", cancel);
      reject(new DOMException("Aborted", "AbortError"));
    };
    signal.addEventListener("abort", cancel, { once: true });
  });
}
async function streamTaskProgress(transport, id, after, signal, receive) {
  const controller = new AbortController();
  const abort = () => controller.abort();
  signal.addEventListener("abort", abort, { once: true });
  if (signal.aborted) controller.abort();
  const timer = setTimeout(abort, 3e4);
  let reader;
  try {
    const request = await transport.request(
      `/api/v1/tasks/${identifier(id)}/events?stream=true&after=${after}`,
      { headers: { Accept: "text/event-stream" }, signal: controller.signal }
    );
    const response = await fetch(request.url, request.options);
    if (!response.ok || !response.headers.get("Content-Type")?.includes("text/event-stream") || !response.body) {
      throw new WorkspaceError("Reconnecting to your task\u2026", response.status);
    }
    reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    for (; ; ) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      if (buffer.length > 65536)
        throw new WorkspaceError("Progress response was too large.");
      let boundary;
      while ((boundary = buffer.indexOf("\n\n")) >= 0) {
        const event = parseProgress(buffer.slice(0, boundary));
        buffer = buffer.slice(boundary + 2);
        if (event) receive(event);
      }
    }
  } finally {
    clearTimeout(timer);
    signal.removeEventListener("abort", abort);
    await reader?.cancel().catch(() => void 0);
  }
}
var tasksEndpoints = {
  list(signal) {
    return this[transportKey].json("/api/v1/tasks", {
      signal
    });
  },
  task(id, signal) {
    return this[transportKey].json(
      `/api/v1/tasks/${identifier(id)}`,
      { signal }
    );
  },
  cancel(id) {
    return this[transportKey].json(
      `/api/v1/tasks/${identifier(id)}/cancel`,
      { method: "POST" }
    );
  },
  create(input, key) {
    return this[transportKey].json("/api/v1/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": key },
      body: JSON.stringify(input)
    });
  },
  async watch(id, signal, snapshot, progress, connection) {
    let cursor = 0;
    while (!signal.aborted) {
      try {
        const task = await this.task(id, signal);
        if (signal.aborted) return;
        cursor = Math.max(cursor, task.event_sequence);
        snapshot(task);
        connection("");
        if (terminal(task.state)) return;
        await streamTaskProgress(
          this[transportKey],
          id,
          cursor,
          signal,
          (event) => {
            if (signal.aborted || event.sequence <= cursor) return;
            cursor = event.sequence;
            progress(event);
          }
        );
        await pause(700, signal);
      } catch (error) {
        if (signal.aborted) return;
        if (error instanceof WorkspaceError && [401, 404].includes(error.status)) {
          connection(error.message);
          return;
        }
        connection("Reconnecting. Your task continues in the background.");
        await pause(4e3, signal).catch(() => void 0);
      }
    }
  }
};

// ../../packages/coworker-client/src/client.ts
var CoworkerClient = class {
  [transportKey];
  constructor(base, getToken) {
    this[transportKey] = new WorkspaceTransport(base, getToken);
  }
};
var endpoints = {
  ...workspaceEndpoints,
  ...conversationsEndpoints,
  ...projectsEndpoints,
  ...flyEndpoints,
  ...githubEndpoints,
  ...connectionsEndpoints,
  ...browserEndpoints,
  ...sandboxEndpoints,
  ...actionsEndpoints,
  ...transactionsEndpoints,
  ...negotiationsEndpoints,
  ...goalsEndpoints,
  ...automationsEndpoints,
  ...notificationsEndpoints,
  ...memoryEndpoints,
  ...agentsEndpoints,
  ...documentsEndpoints,
  ...tasksEndpoints
};
for (const [name, method] of Object.entries(endpoints)) {
  Object.defineProperty(CoworkerClient.prototype, name, {
    value: method,
    configurable: true,
    writable: true
  });
}

// ../../packages/coworker-client/src/client.test.ts
test("Fly client binds review, application and test admissions to explicit owned identities", async () => {
  const original = globalThis.fetch;
  const seen = [];
  const project = "00000000-0000-4000-8000-000000000001";
  const proposal = "00000000-0000-4000-8000-000000000002";
  const execution = "00000000-0000-4000-8000-000000000003";
  const digest = "a".repeat(64);
  globalThis.fetch = (async (url, options) => {
    seen.push({ url: String(url), options });
    return new Response(JSON.stringify({ revision: 2, sha256: digest }), {
      headers: { "Content-Type": "application/json" }
    });
  });
  try {
    const client = new CoworkerClient(
      "/backend",
      async () => "fly-owner-token"
    );
    await client.flyCodeStatus();
    await client.flyWorkspace(project);
    await client.syncFlyWorkspace(project, {
      expected_revision: 1,
      repository: "acme/demo",
      branch: "main",
      commit_sha: "b".repeat(40),
      files: []
    });
    await client.generateFlyPatch(
      project,
      2,
      "Fix the \u09AC\u09BE\u0982\u09B2\u09BE test",
      "fly-patch-once"
    );
    await client.reviewFlyPatch(project, proposal, digest, "approve");
    assert.equal(
      seen.filter((item) => item.url.endsWith("/apply")).length,
      0,
      "approval sends no application"
    );
    await client.applyFlyPatch(project, proposal, digest);
    await client.runFlyRepositoryTests(project, 2, "fly-tests-once", proposal);
    await client.cancelFlyRepositoryTest(project, execution);
    await client.generateFlyRepair(project, execution, "fly-repair-once");
    await client.runFlyRepositoryTests(
      project,
      2,
      "fly-functional-once",
      proposal,
      {
        profile: "python_stdio_v1",
        case_manifest_path: "\u09AC\u09BE\u0982\u09B2\u09BE/fly-tests.json"
      }
    );
    assert.deepEqual(JSON.parse(String(seen[2].options?.body)), {
      expected_revision: 1,
      repository: "acme/demo",
      branch: "main",
      commit_sha: "b".repeat(40),
      files: []
    });
    assert.deepEqual(JSON.parse(String(seen[3].options?.body)), {
      expected_revision: 2,
      instruction: "Fix the \u09AC\u09BE\u0982\u09B2\u09BE test"
    });
    assert.equal(
      new Headers(seen[3].options?.headers).get("Idempotency-Key"),
      "fly-patch-once"
    );
    assert.deepEqual(JSON.parse(String(seen[4].options?.body)), {
      review_sha256: digest,
      decision: "approve"
    });
    assert.deepEqual(JSON.parse(String(seen[5].options?.body)), {
      review_sha256: digest
    });
    assert.deepEqual(JSON.parse(String(seen[6].options?.body)), {
      expected_revision: 2,
      patch_proposal_id: proposal
    });
    assert.equal(
      new Headers(seen[6].options?.headers).get("Idempotency-Key"),
      "fly-tests-once"
    );
    assert.equal(seen[7].options?.method, "DELETE");
    assert.equal(
      seen[8].url,
      `/backend/api/v1/projects/${project}/fly/tests/${execution}/repair`
    );
    assert.equal(
      new Headers(seen[8].options?.headers).get("Idempotency-Key"),
      "fly-repair-once"
    );
    assert.deepEqual(JSON.parse(String(seen[9].options?.body)), {
      expected_revision: 2,
      patch_proposal_id: proposal,
      profile: "python_stdio_v1",
      case_manifest_path: "\u09AC\u09BE\u0982\u09B2\u09BE/fly-tests.json"
    });
    assert.equal(
      new Headers(seen[9].options?.headers).get("Idempotency-Key"),
      "fly-functional-once"
    );
    assert.ok(
      seen.every(
        (item) => new Headers(item.options?.headers).get("Authorization") === "Bearer fly-owner-token"
      )
    );
    assert.ok(
      seen.every(
        (item) => item.options?.redirect === "error" && item.options?.cache === "no-store"
      )
    );
    assert.throws(
      () => client.applyFlyPatch(project, proposal, "changed-digest")
    );
    assert.throws(() => client.flyWorkspace("../foreign-project"));
    assert.equal(seen.length, 10);
  } finally {
    globalThis.fetch = original;
  }
});
test("notification digest client uses authenticated bounded inbox routes and exact members", async () => {
  const original = globalThis.fetch;
  const seen = [];
  globalThis.fetch = (async (url, options) => {
    seen.push({ url: String(url), options });
    return new Response(JSON.stringify({ enabled: true, digests: [] }), {
      headers: { "Content-Type": "application/json" }
    });
  });
  try {
    const client = new CoworkerClient(
      "/backend",
      async () => "digest-test-token"
    );
    const digest = "a".repeat(64);
    const members = [
      "00000001-0000-4000-8000-000000000000",
      "00000002-0000-4000-8000-000000000000"
    ];
    await client.notificationDigests();
    await client.readNotificationDigest(digest, members);
    assert.equal(seen[0].url, "/backend/api/v1/notification-digests");
    assert.equal(
      seen[1].url,
      `/backend/api/v1/notification-digests/${digest}/read`
    );
    assert.equal(seen[1].options?.method, "POST");
    assert.deepEqual(JSON.parse(String(seen[1].options?.body)), {
      notification_ids: members
    });
    assert.equal(
      new Headers(seen[1].options?.headers).get("Authorization"),
      "Bearer digest-test-token"
    );
    assert.equal(
      new Headers(seen[1].options?.headers).get("Content-Type"),
      "application/json"
    );
    assert.equal(seen[1].options?.credentials, "omit");
    assert.equal(seen[1].options?.redirect, "error");
    assert.throws(
      () => client.readNotificationDigest("../another-owner", members)
    );
    assert.equal(seen.length, 2);
  } finally {
    globalThis.fetch = original;
  }
});
test("source uploads accept all six advertised formats without accepting unknown extensions", async () => {
  const original = globalThis.fetch;
  const seen = [];
  const id = "00000000-0000-4000-8000-000000000001";
  const bytes = Uint8Array.from([65, 44, 66, 10]);
  const file = (name, size = bytes.byteLength) => ({
    name,
    size,
    arrayBuffer: async () => bytes.buffer
  });
  globalThis.fetch = (async (url, options) => {
    seen.push({ url: String(url), options });
    return new Response(JSON.stringify({ id }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  });
  try {
    const client = new CoworkerClient(
      "/backend",
      async () => "owner-test-token"
    );
    for (const extension of ["txt", "docx", "pdf", "csv", "xlsx", "pptx"]) {
      const name = "sample." + extension;
      const result = await client.upload(file(name));
      assert.equal(result.id, id);
      const creation = seen[seen.length - 2];
      const content = seen[seen.length - 1];
      assert.equal(creation.url, "/backend/api/v1/documents");
      assert.equal(creation.options?.method, "POST");
      const metadata = JSON.parse(String(creation.options?.body));
      assert.equal(metadata.filename, name);
      assert.equal(metadata.byte_size, bytes.byteLength);
      assert.equal(
        metadata.sha256,
        createHash("sha256").update(bytes).digest("hex")
      );
      assert.equal(content.url, `/backend/api/v1/documents/${id}/content`);
      assert.equal(content.options?.method, "PUT");
      assert.equal(content.options?.body instanceof Object, true);
      assert.equal(
        new Headers(content.options?.headers).get("Authorization"),
        "Bearer owner-test-token"
      );
    }
    assert.equal(seen.length, 12);
    for (const name of ["sample.csv.exe", "sample.svg", "sample.xlsm"]) {
      await assert.rejects(
        client.upload(file(name)),
        (error) => error instanceof WorkspaceError
      );
    }
    await assert.rejects(
      client.upload(file("sample.csv", 0)),
      (error) => error instanceof WorkspaceError
    );
    await assert.rejects(
      client.upload(file("sample.csv", 8 * 1024 * 1024 + 1)),
      (error) => error instanceof WorkspaceError
    );
    assert.equal(
      seen.length,
      12,
      "rejected sources never request upload credentials"
    );
  } finally {
    globalThis.fetch = original;
  }
});
test("Writing upload carries one persisted identity with the exact bytes on every retry", async () => {
  const original = globalThis.fetch;
  const seen = [];
  const id = "00000000-0000-4000-8000-000000000001";
  const file = new File(["\u09AC\u09BE\u0982\u09B2\u09BE exact copy\n"], "edited.txt", {
    type: "text/plain"
  });
  globalThis.fetch = (async (url, options) => {
    seen.push({ url: String(url), options });
    return new Response(JSON.stringify({ id, version_id: id }), {
      headers: { "Content-Type": "application/json" }
    });
  });
  try {
    const client = new CoworkerClient(
      "/backend",
      async () => "writing-owner-token"
    );
    await client.upload(file, "persisted-upload-request");
    await client.upload(file, "persisted-upload-request");
    assert.equal(seen.length, 4);
    for (const index of [0, 2]) {
      assert.equal(
        new Headers(seen[index].options?.headers).get("Idempotency-Key"),
        "persisted-upload-request"
      );
      assert.deepEqual(JSON.parse(String(seen[index].options?.body)), {
        filename: file.name,
        byte_size: file.size,
        sha256: createHash("sha256").update(await file.text()).digest("hex")
      });
      assert.equal(seen[index + 1].options?.body, file);
    }
    await assert.rejects(client.upload(file, "bad key"), /request key/i);
    assert.equal(seen.length, 4);
  } finally {
    globalThis.fetch = original;
  }
});
test("Writing metadata reads use direct owned endpoints and preserve precise project conflicts", async () => {
  const original = globalThis.fetch;
  const seen = [];
  const id = "00000000-0000-4000-8000-000000000001";
  globalThis.fetch = (async (url, options) => {
    seen.push({ url: String(url), options });
    return new Response(
      JSON.stringify(
        options?.method === "POST" ? {
          error: {
            code: "project_revision_conflict",
            message: "Project changed."
          }
        } : { id }
      ),
      {
        status: options?.method === "POST" ? 409 : 200,
        headers: { "Content-Type": "application/json" }
      }
    );
  });
  try {
    const client = new CoworkerClient(
      "/backend",
      async () => "metadata-owner-token"
    );
    await client.artifact(id);
    await client.document(id);
    await client.conversation(id);
    assert.deepEqual(
      seen.map((item) => item.url),
      ["artifacts", "documents", "conversations"].map(
        (kind) => `/backend/api/v1/${kind}/${id}`
      )
    );
    for (const request of seen) {
      assert.equal(
        new Headers(request.options?.headers).get("Authorization"),
        "Bearer metadata-owner-token"
      );
      assert.equal(request.options?.redirect, "error");
      assert.equal(request.options?.credentials, "omit");
    }
    assert.throws(() => client.artifact("../foreign-artifact"));
    await assert.rejects(
      client.linkProjectResource(id, "conversation", id, 7),
      (error) => error instanceof WorkspaceError && error.status === 409 && error.code === "project_revision_conflict"
    );
  } finally {
    globalThis.fetch = original;
  }
});
test("empty TXT code snapshots upload exact zero bytes and retain the owner token", async () => {
  const original = globalThis.fetch;
  const seen = [];
  const id = "00000000-0000-4000-8000-000000000001";
  globalThis.fetch = (async (url, options) => {
    seen.push({ url: String(url), options });
    return new Response(JSON.stringify({ id }), {
      headers: { "Content-Type": "application/json" }
    });
  });
  try {
    const client = new CoworkerClient(
      "/backend",
      async () => "owner-test-token"
    );
    const source = new File([], "package__init__.py.txt", {
      type: "text/plain"
    });
    assert.equal((await client.upload(source)).id, id);
    assert.equal(seen.length, 2);
    assert.deepEqual(JSON.parse(String(seen[0].options?.body)), {
      filename: source.name,
      byte_size: 0,
      sha256: createHash("sha256").update("").digest("hex")
    });
    assert.equal(seen[1].options?.body, source);
    assert.equal(
      new Headers(seen[1].options?.headers).get("Authorization"),
      "Bearer owner-test-token"
    );
  } finally {
    globalThis.fetch = original;
  }
});
for (const [filename, kind, body] of [
  ["package__init__.py.txt", "txt", ""],
  ["legacy-empty.TXT", void 0, ""],
  ["existing.pdf", "pdf", "%PDF-controlled"]
]) {
  test(`source download preserves exact bytes and owner authentication for ${filename}`, async () => {
    const originalFetch = globalThis.fetch;
    const originalDocument = Object.getOwnPropertyDescriptor(
      globalThis,
      "document"
    );
    const originalCreate = URL.createObjectURL;
    const originalRevoke = URL.revokeObjectURL;
    const originalTimeout = globalThis.setTimeout;
    const requests = [];
    const blobs = [];
    const revoked = [];
    let cleanup;
    let clicked = 0;
    let removed = 0;
    let appended = 0;
    const anchor = {
      href: "",
      download: "",
      rel: "",
      click: () => {
        clicked += 1;
      },
      remove: () => {
        removed += 1;
      }
    };
    const id = "00000000-0000-4000-8000-000000000001";
    const bytes = new TextEncoder().encode(body);
    globalThis.fetch = (async (url, options) => {
      requests.push({ url: String(url), options });
      return new Response(bytes);
    });
    Object.defineProperty(globalThis, "document", {
      configurable: true,
      value: {
        createElement: (tag) => {
          assert.equal(tag, "a");
          return anchor;
        },
        body: {
          append: (value) => {
            assert.equal(value, anchor);
            appended += 1;
          }
        }
      }
    });
    URL.createObjectURL = (blob) => {
      blobs.push(blob);
      return "blob:controlled-source";
    };
    URL.revokeObjectURL = (value) => {
      revoked.push(value);
    };
    globalThis.setTimeout = ((handler, timeout, ...args) => {
      if (timeout === 1e4) {
        cleanup = handler;
        return 0;
      }
      return originalTimeout(handler, timeout, ...args);
    });
    try {
      const client = new CoworkerClient(
        "/backend",
        async () => "owner-download-token"
      );
      await client.downloadSourceDocument({
        id,
        filename,
        kind,
        state: "uploaded",
        byte_size: bytes.length,
        sha256: createHash("sha256").update(bytes).digest("hex")
      });
      assert.equal(requests.length, 1);
      assert.equal(requests[0].url, `/backend/api/v1/documents/${id}/content`);
      assert.equal(
        new Headers(requests[0].options?.headers).get("Authorization"),
        "Bearer owner-download-token"
      );
      assert.equal(requests[0].options?.credentials, "omit");
      assert.equal(requests[0].options?.redirect, "error");
      assert.equal(requests[0].options?.cache, "no-store");
      assert.equal(blobs.length, 1);
      assert.deepEqual(new Uint8Array(await blobs[0].arrayBuffer()), bytes);
      assert.deepEqual([appended, clicked, removed], [1, 1, 1]);
      assert.equal(anchor.href, "blob:controlled-source");
      assert.equal(anchor.download, filename);
      assert.equal(anchor.rel, "noreferrer");
      assert.ok(cleanup);
      cleanup();
      assert.deepEqual(revoked, ["blob:controlled-source"]);
    } finally {
      globalThis.fetch = originalFetch;
      if (originalDocument)
        Object.defineProperty(globalThis, "document", originalDocument);
      else Reflect.deleteProperty(globalThis, "document");
      URL.createObjectURL = originalCreate;
      URL.revokeObjectURL = originalRevoke;
      globalThis.setTimeout = originalTimeout;
    }
  });
}
test("source download rejects invalid sizes and empty non-TXT documents before requesting content", async () => {
  const original = globalThis.fetch;
  let requests = 0;
  globalThis.fetch = (async () => {
    requests += 1;
    return new Response();
  });
  try {
    const client = new CoworkerClient(
      "/backend",
      async () => "owner-download-token"
    );
    const source = {
      id: "00000000-0000-4000-8000-000000000001",
      filename: "source.txt",
      kind: "txt",
      state: "uploaded",
      byte_size: 0
    };
    for (const byte_size of [-1, 8 * 1024 * 1024 + 1, Number.NaN, 0.5]) {
      await assert.rejects(
        client.downloadSourceDocument({ ...source, byte_size }),
        /download limit/
      );
    }
    for (const kind of ["pdf", "docx", "csv", "xlsx", "pptx"]) {
      await assert.rejects(
        client.downloadSourceDocument({
          ...source,
          filename: `source.${kind}`,
          kind
        }),
        /download limit/
      );
    }
    await assert.rejects(
      client.downloadSourceDocument({ ...source, kind: "pdf" }),
      /download limit/
    );
    assert.equal(requests, 0);
  } finally {
    globalThis.fetch = original;
  }
});
test("an empty TXT download rejects a nonempty response before creating a browser download", async () => {
  const originalFetch = globalThis.fetch;
  const originalCreate = URL.createObjectURL;
  let requests = 0;
  let downloads = 0;
  globalThis.fetch = (async () => {
    requests += 1;
    return new Response("unexpected bytes");
  });
  URL.createObjectURL = () => {
    downloads += 1;
    return "blob:unexpected";
  };
  try {
    const client = new CoworkerClient(
      "/backend",
      async () => "owner-download-token"
    );
    await assert.rejects(
      client.downloadSourceDocument({
        id: "00000000-0000-4000-8000-000000000001",
        filename: "source.txt",
        kind: "txt",
        state: "uploaded",
        byte_size: 0,
        sha256: createHash("sha256").update("").digest("hex")
      }),
      /size does not match/
    );
    assert.equal(requests, 1);
    assert.equal(downloads, 0);
  } finally {
    globalThis.fetch = originalFetch;
    URL.createObjectURL = originalCreate;
  }
});
test("research links cannot become script, local, credential-bearing, or nonstandard-port links", () => {
  assert.equal(
    sourceLink("https://example.org/research?q=\u09AC\u09BE\u0982\u09B2\u09BE"),
    "https://example.org/research?q=%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE"
  );
  for (const value of [
    void 0,
    "javascript:alert(1)",
    "data:text/html,bad",
    "file:///etc/passwd",
    "http://127.0.0.1/",
    "http://[::1]/",
    "http://2130706433/",
    "https://user:secret@example.org/",
    "https://example.org:8443/",
    "https://localhost/",
    "https://api.internal/",
    "https://example.org\\@localhost/",
    "https://example.org/%0aheader"
  ]) {
    assert.equal(sourceLink(value), void 0);
  }
});
test("workspace base accepts configured endpoints and rejects token-exposing URLs", () => {
  assert.equal(trustedBase("/backend"), "/backend");
  assert.equal(
    trustedBase("https://api.example.test/"),
    "https://api.example.test"
  );
  assert.equal(trustedBase("http://127.0.0.1:8000"), "http://127.0.0.1:8000");
  for (const value of [
    "//evil.test",
    "https://user:password@api.test",
    "http://remote.test",
    "https://api.test?token=secret",
    "javascript:alert(1)"
  ]) {
    assert.throws(() => trustedBase(value));
  }
});
test("owned API uses a fresh token, forbids redirects, and preserves the submission key", async () => {
  const original = globalThis.fetch;
  const seen = [];
  globalThis.fetch = (async (_url, options) => {
    seen.push(options);
    return new Response(JSON.stringify({ id: "task" }), {
      headers: { "Content-Type": "application/json" }
    });
  });
  let token = "test-token-alice";
  try {
    const client = new CoworkerClient("https://api.test", async () => token);
    const body = {
      instruction: "Create a report",
      notes: "Notes",
      document_ids: [],
      output_language: "bn"
    };
    await client.create(body, "same-submission-key");
    token = "test-refreshed-token";
    await client.create(body, "same-submission-key");
    assert.equal(
      new Headers(seen[0].headers).get("Authorization"),
      "Bearer test-token-alice"
    );
    assert.equal(
      new Headers(seen[1].headers).get("Authorization"),
      "Bearer test-refreshed-token"
    );
    assert.equal(
      new Headers(seen[1].headers).get("Idempotency-Key"),
      "same-submission-key"
    );
    assert.equal(seen[0].redirect, "error");
    assert.equal(seen[0].credentials, "omit");
  } finally {
    globalThis.fetch = original;
  }
});
test("conversation rename uses an authenticated PATCH and the exact optimistic revision", async () => {
  const original = globalThis.fetch;
  const seen = [];
  const id = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
  globalThis.fetch = (async (url, options) => {
    seen.push({ url: String(url), options });
    return new Response(
      JSON.stringify({
        id,
        title: "Renamed",
        message_sequence: 3,
        created_at: "2026-11-04T00:00:00Z",
        updated_at: "2026-11-04T00:01:00Z"
      }),
      { headers: { "Content-Type": "application/json" } }
    );
  });
  try {
    const client = new CoworkerClient(
      "/backend",
      async () => "rename-owner-token"
    );
    const updated = await client.renameConversation(
      id,
      "Renamed",
      "2026-11-04T00:00:00Z"
    );
    assert.equal(updated.title, "Renamed");
    assert.equal(seen.length, 1);
    assert.equal(seen[0].url, `/backend/api/v1/conversations/${id}`);
    assert.equal(seen[0].options?.method, "PATCH");
    assert.deepEqual(JSON.parse(String(seen[0].options?.body)), {
      title: "Renamed",
      expected_updated_at: "2026-11-04T00:00:00Z"
    });
    assert.equal(
      new Headers(seen[0].options?.headers).get("Authorization"),
      "Bearer rename-owner-token"
    );
    assert.equal(seen[0].options?.credentials, "omit");
    assert.equal(seen[0].options?.redirect, "error");
    assert.throws(
      () => client.renameConversation("../another-owner", "Foreign", "revision")
    );
    assert.equal(seen.length, 1);
  } finally {
    globalThis.fetch = original;
  }
});
test("signed-out requests never reach the network", async () => {
  const original = globalThis.fetch;
  globalThis.fetch = (async () => {
    throw new Error("must not reach fetch");
  });
  try {
    await assert.rejects(
      new CoworkerClient("/backend", async () => null).me(),
      (error) => error instanceof WorkspaceError && error.status === 401
    );
  } finally {
    globalThis.fetch = original;
  }
});
test("resumable progress parses Unicode safely and rejects invalid events", () => {
  assert.equal(parseProgress(": keepalive"), null);
  assert.deepEqual(
    parseProgress(
      'id: 3\nevent: progress\ndata: {"sequence":3,"state":"running","phase":"draft","message":"\u09AC\u09BE\u0982\u09B2\u09BE"}'
    ),
    { sequence: 3, state: "running", phase: "draft", message: "\u09AC\u09BE\u0982\u09B2\u09BE" }
  );
  assert.throws(
    () => parseProgress(
      'data: {"sequence":1,"state":"sent","phase":"done","message":"Sent"}'
    )
  );
});
test("watch falls back to snapshots after an SSE failure and stops at completion", async () => {
  const client = new CoworkerClient("/backend", async () => "test-token");
  const controller = new AbortController();
  const original = globalThis.fetch;
  let polls = 0;
  const states = [];
  globalThis.fetch = (async (url) => {
    if (String(url).includes("events?"))
      return new Response("unsupported", { status: 502 });
    polls++;
    return new Response(
      JSON.stringify({
        id: "a".repeat(36),
        state: polls === 1 ? "running" : "completed",
        event_sequence: polls
      }),
      { headers: { "Content-Type": "application/json" } }
    );
  });
  try {
    await client.watch(
      "a".repeat(36),
      controller.signal,
      (task) => states.push(task.state),
      () => void 0,
      () => void 0
    );
    assert.deepEqual(states, ["running", "completed"]);
  } finally {
    globalThis.fetch = original;
    controller.abort();
  }
});
test("aborting an event stream stops updates and closes the pending read", async () => {
  const original = globalThis.fetch;
  const controller = new AbortController();
  let cancelled = false;
  let snapshotCount = 0;
  globalThis.fetch = (async (url, options) => {
    if (!String(url).includes("events?"))
      return new Response(
        JSON.stringify({
          id: "b".repeat(36),
          state: "running",
          event_sequence: 1
        })
      );
    return new Response(
      new ReadableStream({
        start(stream) {
          options?.signal?.addEventListener("abort", () => {
            cancelled = true;
            stream.error(new DOMException("Aborted", "AbortError"));
          });
          setTimeout(() => controller.abort(), 5);
        }
      }),
      { headers: { "Content-Type": "text/event-stream" } }
    );
  });
  try {
    await new CoworkerClient("/backend", async () => "test-token").watch(
      "b".repeat(36),
      controller.signal,
      () => {
        snapshotCount++;
      },
      () => assert.fail("must not update after abort"),
      () => void 0
    );
    assert.equal(cancelled, true);
    assert.equal(snapshotCount, 1);
  } finally {
    globalThis.fetch = original;
  }
});
test("browser workspace client keeps commands owner-authenticated and bounded to API routes", async () => {
  const original = globalThis.fetch;
  const seen = [];
  globalThis.fetch = (async (url, options) => {
    seen.push({ url: String(url), options });
    if (String(url).endsWith("/commands"))
      return new Response(JSON.stringify({ commands: [] }), {
        headers: { "Content-Type": "application/json" }
      });
    return new Response(
      JSON.stringify({
        id: "a".repeat(8) + "-" + "a".repeat(4) + "-" + "a".repeat(4) + "-" + "a".repeat(4) + "-" + "a".repeat(12),
        state: "prepared"
      }),
      { headers: { "Content-Type": "application/json" } }
    );
  });
  try {
    const client = new CoworkerClient(
      "https://api.test",
      async () => "browser-token"
    );
    const id = "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa";
    await client.createBrowserSession(
      "research",
      "https://example.com/",
      "browser-session-key"
    );
    await client.browserCommands(id);
    await client.navigateBrowser(id, "https://example.com/results");
    await client.requestBrowserTakeover(id, "login");
    await client.requestBrowserTakeoverFrame(id);
    await client.interactBrowserTakeover(id, {
      frame_version: 1,
      kind: "click",
      x: 0.25,
      y: 0.5
    });
    await client.prepareBrowserTakeoverInput(id, {
      by: "label",
      field: "Password",
      value: "not-logged",
      submit: true
    });
    assert.equal(seen[0].url, "https://api.test/api/v1/browser-sessions");
    assert.equal(
      new Headers(seen[0].options?.headers).get("Idempotency-Key"),
      "browser-session-key"
    );
    assert.equal(
      seen[1].url,
      "https://api.test/api/v1/browser-sessions/" + id + "/commands"
    );
    assert.equal(
      seen[2].url,
      "https://api.test/api/v1/browser-sessions/" + id + "/navigate"
    );
    assert.equal(
      seen[3].url,
      "https://api.test/api/v1/browser-sessions/" + id + "/takeover"
    );
    assert.equal(
      seen[4].url,
      "https://api.test/api/v1/browser-sessions/" + id + "/takeover-frame"
    );
    assert.equal(
      seen[5].url,
      "https://api.test/api/v1/browser-sessions/" + id + "/takeover-interaction"
    );
    assert.deepEqual(JSON.parse(String(seen[5].options?.body)), {
      frame_version: 1,
      kind: "click",
      x: 0.25,
      y: 0.5
    });
    assert.equal(
      seen[6].url,
      "https://api.test/api/v1/browser-sessions/" + id + "/takeover-input"
    );
    assert.deepEqual(JSON.parse(String(seen[6].options?.body)), {
      by: "label",
      field: "Password",
      value: "not-logged",
      submit: true
    });
    for (const request of seen) {
      assert.equal(
        new Headers(request.options?.headers).get("Authorization"),
        "Bearer browser-token"
      );
      assert.equal(request.options?.credentials, "omit");
      assert.equal(request.options?.redirect, "error");
    }
  } finally {
    globalThis.fetch = original;
  }
});
test("CW-10 code review client uses owner-authenticated exact identity without execution route", async () => {
  const original = globalThis.fetch;
  const seen = [];
  const run = "00000001-0000-4000-8000-000000000000";
  const proposal = "00000002-0000-4000-8000-000000000000";
  const digest = "a".repeat(64);
  globalThis.fetch = (async (url, options) => {
    seen.push({ url: String(url), options });
    return new Response(
      JSON.stringify({ proposals: [], execution_authorized: false }),
      {
        headers: { "Content-Type": "application/json" }
      }
    );
  });
  try {
    const client = new CoworkerClient(
      "/backend",
      async () => "code-review-bearer"
    );
    await client.reviewableCodeProposals(run);
    await client.codeProposal(run, proposal);
    await client.reviewCodeProposal(
      run,
      proposal,
      digest,
      "approve",
      "2026-10-16T05:00:00Z"
    );
    await client.revokeCodeProposal(run, proposal, digest);
    assert.equal(seen.length, 4);
    assert.equal(
      seen[0].url,
      `/backend/api/v1/agent-runs/${run}/code-proposals`
    );
    assert.equal(seen[0].options?.method ?? "GET", "GET");
    assert.equal(
      seen[1].url,
      `/backend/api/v1/agent-runs/${run}/code-proposals/${proposal}`
    );
    assert.equal(
      seen[2].url,
      `/backend/api/v1/agent-runs/${run}/code-proposals/${proposal}/review`
    );
    assert.deepEqual(JSON.parse(String(seen[2].options?.body)), {
      review_sha256: digest,
      decision: "approve",
      expires_at: "2026-10-16T05:00:00Z"
    });
    assert.equal(
      seen[3].url,
      `/backend/api/v1/agent-runs/${run}/code-proposals/${proposal}/revoke`
    );
    assert.deepEqual(JSON.parse(String(seen[3].options?.body)), {
      review_sha256: digest
    });
    assert.ok(
      seen.every(
        (item) => new Headers(item.options?.headers).get("Authorization") === "Bearer code-review-bearer"
      )
    );
    assert.ok(seen.every((item) => item.options?.credentials === "omit"));
    assert.ok(seen.every((item) => !item.url.includes("/executions")));
    assert.throws(() => client.codeProposal(run, "../other-owner"));
    assert.equal(seen.length, 4);
  } finally {
    globalThis.fetch = original;
  }
});
test("CW-10 model source drafts are explicit owner requests, not sandbox dispatch", async () => {
  const original = globalThis.fetch;
  const seen = [];
  const runId = "00000001-0000-4000-8000-000000000000";
  globalThis.fetch = (async (url, options) => {
    seen.push({ url: String(url), options });
    return new Response(
      JSON.stringify({ id: "saved-draft", code_executed: false }),
      {
        headers: { "Content-Type": "application/json" }
      }
    );
  });
  try {
    const client = new CoworkerClient("/backend", async () => "owner-token");
    const draft = await client.generateModelCodeProposal(
      runId,
      "model-review-key-01"
    );
    assert.equal(draft.code_executed, false);
    assert.equal(seen.length, 1);
    assert.equal(
      seen[0].url,
      `/backend/api/v1/agent-runs/${runId}/code-proposals/generate`
    );
    assert.equal(seen[0].options?.method, "POST");
    assert.equal(
      new Headers(seen[0].options?.headers).get("Authorization"),
      "Bearer owner-token"
    );
    assert.equal(
      new Headers(seen[0].options?.headers).get("Idempotency-Key"),
      "model-review-key-01"
    );
    assert.equal(seen[0].options?.credentials, "omit");
    assert.ok(!seen[0].url.includes("/dispatch"));
    assert.ok(!seen[0].url.includes("/sandbox"));
    assert.equal(seen[0].options?.body, void 0);
    await assert.rejects(
      client.generateModelCodeProposal(runId, "../injected")
    );
    assert.equal(seen.length, 1);
  } finally {
    globalThis.fetch = original;
  }
});
test("an aborted source download cannot start a browser download after reading the blob", async (context) => {
  const controller = new AbortController();
  const originalFetch = globalThis.fetch;
  const originalCreate = URL.createObjectURL;
  context.after(() => {
    globalThis.fetch = originalFetch;
    URL.createObjectURL = originalCreate;
  });
  URL.createObjectURL = () => assert.fail(
    "must not create an object URL after the owner was invalidated"
  );
  const response = new Response("text");
  response.blob = async () => {
    controller.abort();
    return new Blob(["text"]);
  };
  globalThis.fetch = async () => response;
  const client = new CoworkerClient(
    "/backend",
    async () => "owner-download-token"
  );
  await assert.rejects(
    client.downloadSourceDocument(
      {
        id: "00000000-0000-4000-8000-000000000001",
        filename: "draft.txt",
        kind: "txt",
        state: "uploaded",
        byte_size: 4
      },
      controller.signal
    ),
    { name: "AbortError" }
  );
});
test("an aborted artifact download does not open a late signed URL", async (context) => {
  const controller = new AbortController();
  const id = "00000000-0000-4000-8000-000000000001";
  const originalDocument = Object.getOwnPropertyDescriptor(
    globalThis,
    "document"
  );
  let clicks = 0;
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: {
      body: { append() {
      } },
      createElement: () => ({
        click: () => {
          clicks += 1;
        },
        remove() {
        }
      })
    }
  });
  context.after(() => {
    if (originalDocument)
      Object.defineProperty(globalThis, "document", originalDocument);
    else Reflect.deleteProperty(globalThis, "document");
  });
  context.mock.method(globalThis, "fetch", async () => {
    controller.abort();
    return Response.json({
      url: "https://objects.example/signed-download",
      content_path: null
    });
  });
  const client = new CoworkerClient(
    "/backend",
    async () => "owner-download-token"
  );
  await assert.rejects(
    client.download(
      {
        id,
        filename: "private.pdf",
        content_type: "application/pdf",
        byte_size: 1,
        sha256: "a".repeat(64)
      },
      controller.signal
    ),
    { name: "AbortError" }
  );
  assert.equal(clicks, 0);
});
test("text artifact reader fetches only the authenticated owner-bound content route and verifies its digest", async () => {
  const original = globalThis.fetch;
  const seen = [];
  const id = "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa";
  const content = "# Reviewed draft\n\u09AC\u09BE\u0982\u09B2\u09BE text";
  const bytes = new TextEncoder().encode(content);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  const sha256 = Array.from(
    new Uint8Array(digest),
    (byte) => byte.toString(16).padStart(2, "0")
  ).join("");
  globalThis.fetch = (async (url, options) => {
    seen.push({ url: String(url), options });
    if (String(url).endsWith(`/artifacts/${id}/download`)) {
      return new Response(
        JSON.stringify({
          url: null,
          content_path: `/api/v1/artifacts/${id}/content`
        }),
        {
          headers: { "Content-Type": "application/json" }
        }
      );
    }
    if (String(url).endsWith(`/artifacts/${id}/content`)) {
      return new Response(content, {
        headers: { "Content-Type": "text/markdown; charset=utf-8" }
      });
    }
    throw new Error("Unexpected artifact route");
  });
  try {
    const client = new CoworkerClient(
      "/backend",
      async () => "owner-artifact-token"
    );
    const result = await client.readTextArtifact({
      id,
      filename: "review.md",
      content_type: "text/markdown",
      byte_size: bytes.byteLength,
      sha256
    });
    assert.equal(result, content);
    assert.equal(seen.length, 2);
    assert.equal(seen[0].url, `/backend/api/v1/artifacts/${id}/download`);
    assert.equal(seen[1].url, `/backend/api/v1/artifacts/${id}/content`);
    for (const request of seen) {
      assert.equal(
        new Headers(request.options?.headers).get("Authorization"),
        "Bearer owner-artifact-token"
      );
      assert.equal(request.options?.credentials, "omit");
      assert.equal(request.options?.redirect, "error");
    }
  } finally {
    globalThis.fetch = original;
  }
});
test("text artifact reader ignores signed storage URLs and still uses the owner-authenticated content route", async () => {
  const original = globalThis.fetch;
  const seen = [];
  const id = "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
  const content = "A plain text result";
  const bytes = new TextEncoder().encode(content);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  const sha256 = Array.from(
    new Uint8Array(digest),
    (byte) => byte.toString(16).padStart(2, "0")
  ).join("");
  globalThis.fetch = (async (url, options) => {
    seen.push({ url: String(url), options });
    if (String(url).endsWith(`/artifacts/${id}/download`)) {
      return new Response(
        JSON.stringify({
          url: "https://objects.example/signed-download",
          content_path: null
        }),
        {
          headers: { "Content-Type": "application/json" }
        }
      );
    }
    if (String(url).endsWith(`/artifacts/${id}/content`)) {
      return new Response(content, {
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    }
    throw new Error("Unexpected artifact route");
  });
  try {
    const client = new CoworkerClient(
      "/backend",
      async () => "owner-artifact-token"
    );
    assert.equal(
      await client.readTextArtifact({
        id,
        filename: "notes.txt",
        content_type: "text/plain",
        byte_size: bytes.byteLength,
        sha256
      }),
      content
    );
    assert.deepEqual(
      seen.map((request) => request.url),
      [
        `/backend/api/v1/artifacts/${id}/download`,
        `/backend/api/v1/artifacts/${id}/content`
      ]
    );
    assert.ok(
      seen.every(
        (request) => new Headers(request.options?.headers).get("Authorization") === "Bearer owner-artifact-token"
      )
    );
  } finally {
    globalThis.fetch = original;
  }
});
test("text artifact reader rejects content whose digest does not match saved metadata", async () => {
  const original = globalThis.fetch;
  const id = "cccccccc-cccc-4ccc-8ccc-cccccccccccc";
  const content = "tampered text";
  const bytes = new TextEncoder().encode(content);
  globalThis.fetch = (async (url) => String(url).endsWith("/download") ? new Response(
    JSON.stringify({
      url: null,
      content_path: `/api/v1/artifacts/${id}/content`
    }),
    { headers: { "Content-Type": "application/json" } }
  ) : new Response(content, {
    headers: { "Content-Type": "text/plain" }
  }));
  try {
    const client = new CoworkerClient(
      "/backend",
      async () => "owner-artifact-token"
    );
    await assert.rejects(
      client.readTextArtifact({
        id,
        filename: "notes.txt",
        content_type: "text/plain",
        byte_size: bytes.byteLength,
        sha256: "d".repeat(64)
      }),
      (error) => error instanceof WorkspaceError
    );
  } finally {
    globalThis.fetch = original;
  }
});
test("text artifact reader rejects binary files before making a request", async () => {
  const original = globalThis.fetch;
  let requests = 0;
  globalThis.fetch = (async () => {
    requests += 1;
    throw new Error("must not fetch binary content");
  });
  try {
    const client = new CoworkerClient(
      "/backend",
      async () => "owner-artifact-token"
    );
    await assert.rejects(
      client.readTextArtifact({
        id: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
        filename: "report.pdf",
        content_type: "application/pdf",
        byte_size: 100,
        sha256: "b".repeat(64)
      }),
      (error) => error instanceof WorkspaceError
    );
    assert.equal(requests, 0);
  } finally {
    globalThis.fetch = original;
  }
});
test("conversation reply stream uses authenticated fetch and publishes partial replies", async () => {
  const original = globalThis.fetch;
  const seen = [];
  const encoder = new TextEncoder();
  const snapshot = {
    state: "generating",
    text: "",
    context_truncated: false,
    started_at: "2026-11-04T10:00:00Z"
  };
  const completed = {
    state: "completed",
    text: "\u09AC\u09BE\u0982\u09B2\u09BE \u0989\u09A4\u09CD\u09A4\u09B0",
    context_truncated: false,
    completed_at: "2026-11-04T10:00:02Z"
  };
  const frames = [
    `event: snapshot\r
data: ${JSON.stringify(snapshot)}\r
\r
`,
    `event: delta\r
data: ${JSON.stringify({ delta: "\u09AC\u09BE\u0982\u09B2\u09BE " })}\r
\r
`,
    `event: delta\r
data: ${JSON.stringify({ delta: "\u0989\u09A4\u09CD\u09A4\u09B0" })}\r
\r
`,
    `event: final\r
data: ${JSON.stringify(completed)}\r
\r
`
  ];
  const bytes = encoder.encode(frames.join(""));
  const chunks = [
    bytes.slice(0, 9),
    bytes.slice(9, 41),
    bytes.slice(41, 79),
    bytes.slice(79)
  ];
  const body = new ReadableStream({
    start(controller) {
      for (const chunk of chunks) controller.enqueue(chunk);
      controller.close();
    }
  });
  globalThis.fetch = (async (url, options) => {
    seen.push({ url: String(url), options });
    return new Response(body, {
      headers: { "Content-Type": "text/event-stream; charset=utf-8" }
    });
  });
  try {
    const client = new CoworkerClient(
      "/backend",
      async () => "stream-test-token"
    );
    const updates = [];
    const projectId = "00000003-0000-4000-8000-000000000000";
    const reply = await client.replyToConversationMessageStream(
      "00000001-0000-4000-8000-000000000000",
      "00000002-0000-4000-8000-000000000000",
      3,
      (value) => updates.push({ state: value.state, text: value.text }),
      void 0,
      projectId
    );
    assert.equal(reply.state, "completed");
    assert.equal(reply.text, "\u09AC\u09BE\u0982\u09B2\u09BE \u0989\u09A4\u09CD\u09A4\u09B0");
    assert.deepEqual(updates, [
      { state: "generating", text: "" },
      { state: "generating", text: "\u09AC\u09BE\u0982\u09B2\u09BE " },
      { state: "generating", text: "\u09AC\u09BE\u0982\u09B2\u09BE \u0989\u09A4\u09CD\u09A4\u09B0" },
      { state: "completed", text: "\u09AC\u09BE\u0982\u09B2\u09BE \u0989\u09A4\u09CD\u09A4\u09B0" }
    ]);
    assert.equal(
      seen[0].url,
      "/backend/api/v1/conversations/00000001-0000-4000-8000-000000000000/messages/00000002-0000-4000-8000-000000000000/reply/stream"
    );
    assert.equal(seen[0].options?.method, "POST");
    const headers = new Headers(seen[0].options?.headers);
    assert.equal(headers.get("Authorization"), "Bearer stream-test-token");
    assert.equal(headers.get("Accept"), "text/event-stream");
    assert.equal(headers.get("Content-Type"), "application/json");
    assert.equal(seen[0].options?.credentials, "omit");
    assert.equal(seen[0].options?.redirect, "error");
    assert.equal(seen[0].options?.cache, "no-store");
    assert.deepEqual(JSON.parse(String(seen[0].options?.body)), {
      expected_sequence: 3,
      project_id: projectId
    });
  } finally {
    globalThis.fetch = original;
  }
});
test("conversation reply stream rejects malformed or incomplete events", async () => {
  const original = globalThis.fetch;
  globalThis.fetch = (async () => new Response(
    ["event: delta", 'data: {"delta":"orphan"}', "", ""].join("\n"),
    { headers: { "Content-Type": "text/event-stream" } }
  ));
  try {
    const client = new CoworkerClient(
      "/backend",
      async () => "stream-test-token"
    );
    await assert.rejects(
      client.replyToConversationMessageStream(
        "00000001-0000-4000-8000-000000000000",
        "00000002-0000-4000-8000-000000000000",
        1,
        () => void 0
      )
    );
  } finally {
    globalThis.fetch = original;
  }
});
test(
  "conversation reply publishes its snapshot before EOF and aborts the pending body read",
  { timeout: 2e3 },
  async (context) => {
    const controller = new AbortController();
    const snapshot = {
      state: "generating",
      text: "\u09AC\u09BE\u0982\u09B2\u09BE",
      context_truncated: false
    };
    const bodyBytes = new TextEncoder().encode(
      `event: snapshot
data: ${JSON.stringify(snapshot)}

`
    );
    let requestSignal;
    let receiveSnapshot;
    const firstUpdate = new Promise((resolve) => {
      receiveSnapshot = resolve;
    });
    context.mock.method(
      globalThis,
      "fetch",
      (_url, options) => {
        requestSignal = options.signal;
        const body = new ReadableStream({
          start(stream) {
            stream.enqueue(bodyBytes);
            requestSignal?.addEventListener(
              "abort",
              () => stream.error(requestSignal?.reason),
              { once: true }
            );
          }
        });
        return Promise.resolve(
          new Response(body, {
            headers: { "Content-Type": "text/event-stream" }
          })
        );
      }
    );
    const client = new CoworkerClient("/backend", async () => "fixture-token");
    const pending = client.replyToConversationMessageStream(
      "00000001-0000-4000-8000-000000000000",
      "00000002-0000-4000-8000-000000000000",
      1,
      (reply) => receiveSnapshot(reply.text),
      controller.signal
    );
    const aborts = assert.rejects(pending, { name: "AbortError" });
    const deadline = AbortSignal.timeout(500);
    try {
      const update = await Promise.race([
        firstUpdate,
        new Promise(
          (_resolve, reject) => deadline.addEventListener(
            "abort",
            () => reject(
              new Error(
                "Snapshot did not arrive while the response body was open."
              )
            ),
            { once: true }
          )
        )
      ]);
      assert.equal(update, snapshot.text);
      assert.equal(requestSignal?.aborted, false);
    } finally {
      controller.abort();
      await aborts;
    }
    assert.equal(requestSignal?.aborted, true);
  }
);
test(
  "conversation reply retains its deadline after the first streamed event",
  { timeout: 2e3 },
  async (context) => {
    context.mock.timers.enable({ apis: ["setTimeout"] });
    let receiveSnapshot;
    const firstUpdate = new Promise((resolve) => {
      receiveSnapshot = resolve;
    });
    const bytes = new TextEncoder().encode(
      'event: snapshot\ndata: {"state":"generating","text":"\u09AC\u09BE\u0982\u09B2\u09BE"}\n\n'
    );
    context.mock.method(
      globalThis,
      "fetch",
      (_url, options) => Promise.resolve(
        new Response(
          new ReadableStream({
            start(stream) {
              stream.enqueue(bytes);
              options.signal?.addEventListener(
                "abort",
                () => stream.error(options.signal?.reason),
                { once: true }
              );
            }
          }),
          { headers: { "Content-Type": "text/event-stream" } }
        )
      )
    );
    const client = new CoworkerClient("/backend", async () => "fixture-token");
    const result = client.replyToConversationMessageStream(
      "00000001-0000-4000-8000-000000000000",
      "00000002-0000-4000-8000-000000000000",
      1,
      receiveSnapshot
    );
    const expires = assert.rejects(
      result,
      (error) => error instanceof FetchTimeoutError && error.timeoutMs === 75e3
    );
    await firstUpdate;
    context.mock.timers.tick(75e3);
    await expires;
  }
);
test("conversation reply stream enforces the 16 KB UTF-8 response limit", async () => {
  const original = globalThis.fetch;
  const snapshot = { state: "generating", text: "", context_truncated: false };
  const body = [
    "event: snapshot",
    `data: ${JSON.stringify(snapshot)}`,
    "",
    "event: delta",
    `data: ${JSON.stringify({ delta: "x".repeat(16001) })}`,
    "",
    ""
  ].join("\n");
  globalThis.fetch = (async () => new Response(body, {
    headers: { "Content-Type": "text/event-stream" }
  }));
  try {
    const client = new CoworkerClient(
      "/backend",
      async () => "stream-test-token"
    );
    await assert.rejects(
      client.replyToConversationMessageStream(
        "00000001-0000-4000-8000-000000000000",
        "00000002-0000-4000-8000-000000000000",
        1,
        () => void 0
      )
    );
  } finally {
    globalThis.fetch = original;
  }
});
test("source text documents reject a response with a mismatched SHA-256 digest", async () => {
  const original = globalThis.fetch;
  const bytes = new TextEncoder().encode("tampered body");
  globalThis.fetch = (async () => new Response(bytes));
  try {
    const client = new CoworkerClient(
      "/backend",
      async () => "owner-document-token"
    );
    const document2 = {
      id: "00000000-0000-4000-8000-000000000000",
      filename: "notes.txt",
      kind: "txt",
      state: "uploaded",
      byte_size: bytes.byteLength,
      sha256: "0".repeat(64)
    };
    const read = client.readTextDocument;
    await assert.rejects(
      read.call(client, document2),
      /failed its integrity check/i
    );
  } finally {
    globalThis.fetch = original;
  }
});
test("source text documents are read through the owner-authenticated content route and SHA-256 is verified", async () => {
  const original = globalThis.fetch;
  const seen = [];
  const body = "A saved writing draft. \u09AC\u09BE\u0982\u09B2\u09BE \u09B2\u09C7\u0996\u09BE\u0964";
  const bytes = new TextEncoder().encode(body);
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  const id = "00000000-0000-4000-8000-000000000000";
  globalThis.fetch = (async (url, options) => {
    seen.push({ url: String(url), options });
    return new Response(bytes, {
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    });
  });
  try {
    const client = new CoworkerClient(
      "/backend",
      async () => "owner-document-token"
    );
    const document2 = {
      id,
      filename: "notes.txt",
      kind: "txt",
      state: "uploaded",
      byte_size: bytes.byteLength,
      sha256
    };
    const read = client.readTextDocument;
    assert.equal(await read.call(client, document2), body);
    assert.equal(seen.length, 1);
    assert.equal(seen[0].url, `/backend/api/v1/documents/${id}/content`);
    assert.equal(
      new Headers(seen[0].options?.headers).get("Authorization"),
      "Bearer owner-document-token"
    );
    assert.equal(seen[0].options?.credentials, "omit");
    assert.equal(seen[0].options?.redirect, "error");
  } finally {
    globalThis.fetch = original;
  }
});
test("task brief preview distinguishes omitted memory from explicit empty selection", async () => {
  const original = globalThis.fetch;
  const bodies = [];
  const conversation = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
  const message = "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
  globalThis.fetch = (async (_url, options) => {
    bodies.push(JSON.parse(String(options?.body)));
    return new Response(
      JSON.stringify({
        state: "ready",
        brief: null,
        canonical_digest: "a".repeat(64)
      }),
      {
        headers: { "Content-Type": "application/json" }
      }
    );
  });
  try {
    const client = new CoworkerClient(
      "/backend",
      async () => "day5-test-token"
    );
    const brief = {
      objective: "Create the Bangla report",
      constraints: [],
      deliverables: ["Report"],
      source_ids: [],
      output_language: "bn"
    };
    const pin = {
      fact_id: "cccccccc-cccc-4ccc-8ccc-cccccccccccc",
      expected_version: 3
    };
    await client.previewConversationTaskBrief(
      conversation,
      message,
      1,
      brief,
      null,
      [pin]
    );
    await client.previewConversationTaskBrief(
      conversation,
      message,
      1,
      brief,
      null,
      []
    );
    await client.previewConversationTaskBrief(conversation, message, 1, brief);
    assert.deepEqual(bodies[0].memory_pins, [pin]);
    assert.deepEqual(bodies[1].memory_pins, []);
    assert.equal(Object.hasOwn(bodies[2], "memory_pins"), false);
  } finally {
    globalThis.fetch = original;
  }
});
test("task dispatch binds exact memory versions, including an explicit empty selection", async () => {
  const original = globalThis.fetch;
  const bodies = [];
  const conversation = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
  const message = "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
  globalThis.fetch = (async (_url, options) => {
    bodies.push(JSON.parse(String(options?.body)));
    return new Response(
      JSON.stringify({ run_id: "run", state: "queued", replayed: false }),
      {
        headers: { "Content-Type": "application/json" }
      }
    );
  });
  try {
    const client = new CoworkerClient(
      "/backend",
      async () => "day5-test-token"
    );
    const pin = {
      fact_id: "cccccccc-cccc-4ccc-8ccc-cccccccccccc",
      expected_version: 3
    };
    await client.dispatchConversationMessage(conversation, message, 1, null, [
      pin
    ]);
    await client.dispatchConversationMessage(
      conversation,
      message,
      1,
      null,
      []
    );
    await client.dispatchConversationMessage(conversation, message, 1);
    assert.deepEqual(bodies[0].memory_pins, [pin]);
    assert.deepEqual(bodies[1].memory_pins, []);
    assert.equal(Object.hasOwn(bodies[2], "memory_pins"), false);
  } finally {
    globalThis.fetch = original;
  }
});
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vcGFja2FnZXMvY293b3JrZXItY2xpZW50L3NyYy9jbGllbnQudGVzdC50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy9odHRwL3NyYy9mZXRjaFdpdGhUaW1lb3V0LnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLWNsaWVudC9zcmMvdHJhbnNwb3J0LnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLWNsaWVudC9zcmMvZW5kcG9pbnRzL3dvcmtzcGFjZS50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy9jb3dvcmtlci1jbGllbnQvc3JjL2VuZHBvaW50cy9jb252ZXJzYXRpb24tcmVwbHktc3RyZWFtLnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLWNsaWVudC9zcmMvdmFsaWRhdGlvbi50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy9jb3dvcmtlci1jbGllbnQvc3JjL2VuZHBvaW50cy9jb252ZXJzYXRpb25zLnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLWNsaWVudC9zcmMvZW5kcG9pbnRzL3Byb2plY3RzLnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLWNsaWVudC9zcmMvZW5kcG9pbnRzL2ZseS50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy9jb3dvcmtlci1jbGllbnQvc3JjL2VuZHBvaW50cy9naXRodWIudHMiLCAiLi4vLi4vLi4vcGFja2FnZXMvY293b3JrZXItY2xpZW50L3NyYy9lbmRwb2ludHMvY29ubmVjdGlvbnMudHMiLCAiLi4vLi4vLi4vcGFja2FnZXMvY293b3JrZXItY2xpZW50L3NyYy9lbmRwb2ludHMvYnJvd3Nlci50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy9jb3dvcmtlci1jbGllbnQvc3JjL2VuZHBvaW50cy9zYW5kYm94LnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLWNsaWVudC9zcmMvZW5kcG9pbnRzL2FjdGlvbnMudHMiLCAiLi4vLi4vLi4vcGFja2FnZXMvY293b3JrZXItY2xpZW50L3NyYy9lbmRwb2ludHMvdHJhbnNhY3Rpb25zLnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLWNsaWVudC9zcmMvZW5kcG9pbnRzL25lZ290aWF0aW9ucy50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy9jb3dvcmtlci1jbGllbnQvc3JjL2VuZHBvaW50cy9nb2Fscy50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy9jb3dvcmtlci1jbGllbnQvc3JjL2VuZHBvaW50cy9hdXRvbWF0aW9ucy50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy9jb3dvcmtlci1jbGllbnQvc3JjL2VuZHBvaW50cy9ub3RpZmljYXRpb25zLnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLWNsaWVudC9zcmMvZW5kcG9pbnRzL21lbW9yeS50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy9jb3dvcmtlci1jbGllbnQvc3JjL2VuZHBvaW50cy9hZ2VudHMudHMiLCAiLi4vLi4vLi4vcGFja2FnZXMvY293b3JrZXItY2xpZW50L3NyYy9lbmRwb2ludHMvZG9jdW1lbnRzLnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLWNsaWVudC9zcmMvZW5kcG9pbnRzL3Rhc2tzLnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLWNsaWVudC9zcmMvY2xpZW50LnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJpbXBvcnQgdGVzdCBmcm9tIFwibm9kZTp0ZXN0XCI7XG5pbXBvcnQgYXNzZXJ0IGZyb20gXCJub2RlOmFzc2VydC9zdHJpY3RcIjtcbmltcG9ydCB7IGNyZWF0ZUhhc2ggfSBmcm9tIFwibm9kZTpjcnlwdG9cIjtcbmltcG9ydCB7XG4gIENvd29ya2VyQ2xpZW50LFxuICBXb3Jrc3BhY2VFcnJvcixcbiAgcGFyc2VQcm9ncmVzcyxcbiAgc291cmNlTGluayxcbiAgdHJ1c3RlZEJhc2UsXG59IGZyb20gXCJAcnVraC9jb3dvcmtlci1jbGllbnRcIjtcbmltcG9ydCB7IEZldGNoVGltZW91dEVycm9yIH0gZnJvbSBcIkBydWtoL2h0dHBcIjtcblxudGVzdChcIkZseSBjbGllbnQgYmluZHMgcmV2aWV3LCBhcHBsaWNhdGlvbiBhbmQgdGVzdCBhZG1pc3Npb25zIHRvIGV4cGxpY2l0IG93bmVkIGlkZW50aXRpZXNcIiwgYXN5bmMgKCkgPT4ge1xuICBjb25zdCBvcmlnaW5hbCA9IGdsb2JhbFRoaXMuZmV0Y2g7XG4gIGNvbnN0IHNlZW46IEFycmF5PHsgdXJsOiBzdHJpbmc7IG9wdGlvbnM/OiBSZXF1ZXN0SW5pdCB9PiA9IFtdO1xuICBjb25zdCBwcm9qZWN0ID0gXCIwMDAwMDAwMC0wMDAwLTQwMDAtODAwMC0wMDAwMDAwMDAwMDFcIjtcbiAgY29uc3QgcHJvcG9zYWwgPSBcIjAwMDAwMDAwLTAwMDAtNDAwMC04MDAwLTAwMDAwMDAwMDAwMlwiO1xuICBjb25zdCBleGVjdXRpb24gPSBcIjAwMDAwMDAwLTAwMDAtNDAwMC04MDAwLTAwMDAwMDAwMDAwM1wiO1xuICBjb25zdCBkaWdlc3QgPSBcImFcIi5yZXBlYXQoNjQpO1xuICBnbG9iYWxUaGlzLmZldGNoID0gKGFzeW5jICh1cmwsIG9wdGlvbnMpID0+IHtcbiAgICBzZWVuLnB1c2goeyB1cmw6IFN0cmluZyh1cmwpLCBvcHRpb25zIH0pO1xuICAgIHJldHVybiBuZXcgUmVzcG9uc2UoSlNPTi5zdHJpbmdpZnkoeyByZXZpc2lvbjogMiwgc2hhMjU2OiBkaWdlc3QgfSksIHtcbiAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICB9KTtcbiAgfSkgYXMgdHlwZW9mIGZldGNoO1xuICB0cnkge1xuICAgIGNvbnN0IGNsaWVudCA9IG5ldyBDb3dvcmtlckNsaWVudChcbiAgICAgIFwiL2JhY2tlbmRcIixcbiAgICAgIGFzeW5jICgpID0+IFwiZmx5LW93bmVyLXRva2VuXCIsXG4gICAgKTtcbiAgICBhd2FpdCBjbGllbnQuZmx5Q29kZVN0YXR1cygpO1xuICAgIGF3YWl0IGNsaWVudC5mbHlXb3Jrc3BhY2UocHJvamVjdCk7XG4gICAgYXdhaXQgY2xpZW50LnN5bmNGbHlXb3Jrc3BhY2UocHJvamVjdCwge1xuICAgICAgZXhwZWN0ZWRfcmV2aXNpb246IDEsXG4gICAgICByZXBvc2l0b3J5OiBcImFjbWUvZGVtb1wiLFxuICAgICAgYnJhbmNoOiBcIm1haW5cIixcbiAgICAgIGNvbW1pdF9zaGE6IFwiYlwiLnJlcGVhdCg0MCksXG4gICAgICBmaWxlczogW10sXG4gICAgfSk7XG4gICAgYXdhaXQgY2xpZW50LmdlbmVyYXRlRmx5UGF0Y2goXG4gICAgICBwcm9qZWN0LFxuICAgICAgMixcbiAgICAgIFwiRml4IHRoZSBcdTA5QUNcdTA5QkVcdTA5ODJcdTA5QjJcdTA5QkUgdGVzdFwiLFxuICAgICAgXCJmbHktcGF0Y2gtb25jZVwiLFxuICAgICk7XG4gICAgYXdhaXQgY2xpZW50LnJldmlld0ZseVBhdGNoKHByb2plY3QsIHByb3Bvc2FsLCBkaWdlc3QsIFwiYXBwcm92ZVwiKTtcbiAgICBhc3NlcnQuZXF1YWwoXG4gICAgICBzZWVuLmZpbHRlcigoaXRlbSkgPT4gaXRlbS51cmwuZW5kc1dpdGgoXCIvYXBwbHlcIikpLmxlbmd0aCxcbiAgICAgIDAsXG4gICAgICBcImFwcHJvdmFsIHNlbmRzIG5vIGFwcGxpY2F0aW9uXCIsXG4gICAgKTtcbiAgICBhd2FpdCBjbGllbnQuYXBwbHlGbHlQYXRjaChwcm9qZWN0LCBwcm9wb3NhbCwgZGlnZXN0KTtcbiAgICBhd2FpdCBjbGllbnQucnVuRmx5UmVwb3NpdG9yeVRlc3RzKHByb2plY3QsIDIsIFwiZmx5LXRlc3RzLW9uY2VcIiwgcHJvcG9zYWwpO1xuICAgIGF3YWl0IGNsaWVudC5jYW5jZWxGbHlSZXBvc2l0b3J5VGVzdChwcm9qZWN0LCBleGVjdXRpb24pO1xuICAgIGF3YWl0IGNsaWVudC5nZW5lcmF0ZUZseVJlcGFpcihwcm9qZWN0LCBleGVjdXRpb24sIFwiZmx5LXJlcGFpci1vbmNlXCIpO1xuICAgIGF3YWl0IGNsaWVudC5ydW5GbHlSZXBvc2l0b3J5VGVzdHMoXG4gICAgICBwcm9qZWN0LFxuICAgICAgMixcbiAgICAgIFwiZmx5LWZ1bmN0aW9uYWwtb25jZVwiLFxuICAgICAgcHJvcG9zYWwsXG4gICAgICB7XG4gICAgICAgIHByb2ZpbGU6IFwicHl0aG9uX3N0ZGlvX3YxXCIsXG4gICAgICAgIGNhc2VfbWFuaWZlc3RfcGF0aDogXCJcdTA5QUNcdTA5QkVcdTA5ODJcdTA5QjJcdTA5QkUvZmx5LXRlc3RzLmpzb25cIixcbiAgICAgIH0sXG4gICAgKTtcbiAgICBhc3NlcnQuZGVlcEVxdWFsKEpTT04ucGFyc2UoU3RyaW5nKHNlZW5bMl0ub3B0aW9ucz8uYm9keSkpLCB7XG4gICAgICBleHBlY3RlZF9yZXZpc2lvbjogMSxcbiAgICAgIHJlcG9zaXRvcnk6IFwiYWNtZS9kZW1vXCIsXG4gICAgICBicmFuY2g6IFwibWFpblwiLFxuICAgICAgY29tbWl0X3NoYTogXCJiXCIucmVwZWF0KDQwKSxcbiAgICAgIGZpbGVzOiBbXSxcbiAgICB9KTtcbiAgICBhc3NlcnQuZGVlcEVxdWFsKEpTT04ucGFyc2UoU3RyaW5nKHNlZW5bM10ub3B0aW9ucz8uYm9keSkpLCB7XG4gICAgICBleHBlY3RlZF9yZXZpc2lvbjogMixcbiAgICAgIGluc3RydWN0aW9uOiBcIkZpeCB0aGUgXHUwOUFDXHUwOUJFXHUwOTgyXHUwOUIyXHUwOUJFIHRlc3RcIixcbiAgICB9KTtcbiAgICBhc3NlcnQuZXF1YWwoXG4gICAgICBuZXcgSGVhZGVycyhzZWVuWzNdLm9wdGlvbnM/LmhlYWRlcnMpLmdldChcIklkZW1wb3RlbmN5LUtleVwiKSxcbiAgICAgIFwiZmx5LXBhdGNoLW9uY2VcIixcbiAgICApO1xuICAgIGFzc2VydC5kZWVwRXF1YWwoSlNPTi5wYXJzZShTdHJpbmcoc2Vlbls0XS5vcHRpb25zPy5ib2R5KSksIHtcbiAgICAgIHJldmlld19zaGEyNTY6IGRpZ2VzdCxcbiAgICAgIGRlY2lzaW9uOiBcImFwcHJvdmVcIixcbiAgICB9KTtcbiAgICBhc3NlcnQuZGVlcEVxdWFsKEpTT04ucGFyc2UoU3RyaW5nKHNlZW5bNV0ub3B0aW9ucz8uYm9keSkpLCB7XG4gICAgICByZXZpZXdfc2hhMjU2OiBkaWdlc3QsXG4gICAgfSk7XG4gICAgYXNzZXJ0LmRlZXBFcXVhbChKU09OLnBhcnNlKFN0cmluZyhzZWVuWzZdLm9wdGlvbnM/LmJvZHkpKSwge1xuICAgICAgZXhwZWN0ZWRfcmV2aXNpb246IDIsXG4gICAgICBwYXRjaF9wcm9wb3NhbF9pZDogcHJvcG9zYWwsXG4gICAgfSk7XG4gICAgYXNzZXJ0LmVxdWFsKFxuICAgICAgbmV3IEhlYWRlcnMoc2Vlbls2XS5vcHRpb25zPy5oZWFkZXJzKS5nZXQoXCJJZGVtcG90ZW5jeS1LZXlcIiksXG4gICAgICBcImZseS10ZXN0cy1vbmNlXCIsXG4gICAgKTtcbiAgICBhc3NlcnQuZXF1YWwoc2Vlbls3XS5vcHRpb25zPy5tZXRob2QsIFwiREVMRVRFXCIpO1xuICAgIGFzc2VydC5lcXVhbChcbiAgICAgIHNlZW5bOF0udXJsLFxuICAgICAgYC9iYWNrZW5kL2FwaS92MS9wcm9qZWN0cy8ke3Byb2plY3R9L2ZseS90ZXN0cy8ke2V4ZWN1dGlvbn0vcmVwYWlyYCxcbiAgICApO1xuICAgIGFzc2VydC5lcXVhbChcbiAgICAgIG5ldyBIZWFkZXJzKHNlZW5bOF0ub3B0aW9ucz8uaGVhZGVycykuZ2V0KFwiSWRlbXBvdGVuY3ktS2V5XCIpLFxuICAgICAgXCJmbHktcmVwYWlyLW9uY2VcIixcbiAgICApO1xuICAgIGFzc2VydC5kZWVwRXF1YWwoSlNPTi5wYXJzZShTdHJpbmcoc2Vlbls5XS5vcHRpb25zPy5ib2R5KSksIHtcbiAgICAgIGV4cGVjdGVkX3JldmlzaW9uOiAyLFxuICAgICAgcGF0Y2hfcHJvcG9zYWxfaWQ6IHByb3Bvc2FsLFxuICAgICAgcHJvZmlsZTogXCJweXRob25fc3RkaW9fdjFcIixcbiAgICAgIGNhc2VfbWFuaWZlc3RfcGF0aDogXCJcdTA5QUNcdTA5QkVcdTA5ODJcdTA5QjJcdTA5QkUvZmx5LXRlc3RzLmpzb25cIixcbiAgICB9KTtcbiAgICBhc3NlcnQuZXF1YWwoXG4gICAgICBuZXcgSGVhZGVycyhzZWVuWzldLm9wdGlvbnM/LmhlYWRlcnMpLmdldChcIklkZW1wb3RlbmN5LUtleVwiKSxcbiAgICAgIFwiZmx5LWZ1bmN0aW9uYWwtb25jZVwiLFxuICAgICk7XG4gICAgYXNzZXJ0Lm9rKFxuICAgICAgc2Vlbi5ldmVyeShcbiAgICAgICAgKGl0ZW0pID0+XG4gICAgICAgICAgbmV3IEhlYWRlcnMoaXRlbS5vcHRpb25zPy5oZWFkZXJzKS5nZXQoXCJBdXRob3JpemF0aW9uXCIpID09PVxuICAgICAgICAgIFwiQmVhcmVyIGZseS1vd25lci10b2tlblwiLFxuICAgICAgKSxcbiAgICApO1xuICAgIGFzc2VydC5vayhcbiAgICAgIHNlZW4uZXZlcnkoXG4gICAgICAgIChpdGVtKSA9PlxuICAgICAgICAgIGl0ZW0ub3B0aW9ucz8ucmVkaXJlY3QgPT09IFwiZXJyb3JcIiAmJlxuICAgICAgICAgIGl0ZW0ub3B0aW9ucz8uY2FjaGUgPT09IFwibm8tc3RvcmVcIixcbiAgICAgICksXG4gICAgKTtcbiAgICBhc3NlcnQudGhyb3dzKCgpID0+XG4gICAgICBjbGllbnQuYXBwbHlGbHlQYXRjaChwcm9qZWN0LCBwcm9wb3NhbCwgXCJjaGFuZ2VkLWRpZ2VzdFwiKSxcbiAgICApO1xuICAgIGFzc2VydC50aHJvd3MoKCkgPT4gY2xpZW50LmZseVdvcmtzcGFjZShcIi4uL2ZvcmVpZ24tcHJvamVjdFwiKSk7XG4gICAgYXNzZXJ0LmVxdWFsKHNlZW4ubGVuZ3RoLCAxMCk7XG4gIH0gZmluYWxseSB7XG4gICAgZ2xvYmFsVGhpcy5mZXRjaCA9IG9yaWdpbmFsO1xuICB9XG59KTtcblxudGVzdChcIm5vdGlmaWNhdGlvbiBkaWdlc3QgY2xpZW50IHVzZXMgYXV0aGVudGljYXRlZCBib3VuZGVkIGluYm94IHJvdXRlcyBhbmQgZXhhY3QgbWVtYmVyc1wiLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IG9yaWdpbmFsID0gZ2xvYmFsVGhpcy5mZXRjaDtcbiAgY29uc3Qgc2VlbjogeyB1cmw6IHN0cmluZzsgb3B0aW9ucz86IFJlcXVlc3RJbml0IH1bXSA9IFtdO1xuICBnbG9iYWxUaGlzLmZldGNoID0gKGFzeW5jICh1cmwsIG9wdGlvbnMpID0+IHtcbiAgICBzZWVuLnB1c2goeyB1cmw6IFN0cmluZyh1cmwpLCBvcHRpb25zIH0pO1xuICAgIHJldHVybiBuZXcgUmVzcG9uc2UoSlNPTi5zdHJpbmdpZnkoeyBlbmFibGVkOiB0cnVlLCBkaWdlc3RzOiBbXSB9KSwge1xuICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgIH0pO1xuICB9KSBhcyB0eXBlb2YgZmV0Y2g7XG4gIHRyeSB7XG4gICAgY29uc3QgY2xpZW50ID0gbmV3IENvd29ya2VyQ2xpZW50KFxuICAgICAgXCIvYmFja2VuZFwiLFxuICAgICAgYXN5bmMgKCkgPT4gXCJkaWdlc3QtdGVzdC10b2tlblwiLFxuICAgICk7XG4gICAgY29uc3QgZGlnZXN0ID0gXCJhXCIucmVwZWF0KDY0KTtcbiAgICBjb25zdCBtZW1iZXJzID0gW1xuICAgICAgXCIwMDAwMDAwMS0wMDAwLTQwMDAtODAwMC0wMDAwMDAwMDAwMDBcIixcbiAgICAgIFwiMDAwMDAwMDItMDAwMC00MDAwLTgwMDAtMDAwMDAwMDAwMDAwXCIsXG4gICAgXTtcbiAgICBhd2FpdCBjbGllbnQubm90aWZpY2F0aW9uRGlnZXN0cygpO1xuICAgIGF3YWl0IGNsaWVudC5yZWFkTm90aWZpY2F0aW9uRGlnZXN0KGRpZ2VzdCwgbWVtYmVycyk7XG4gICAgYXNzZXJ0LmVxdWFsKHNlZW5bMF0udXJsLCBcIi9iYWNrZW5kL2FwaS92MS9ub3RpZmljYXRpb24tZGlnZXN0c1wiKTtcbiAgICBhc3NlcnQuZXF1YWwoXG4gICAgICBzZWVuWzFdLnVybCxcbiAgICAgIGAvYmFja2VuZC9hcGkvdjEvbm90aWZpY2F0aW9uLWRpZ2VzdHMvJHtkaWdlc3R9L3JlYWRgLFxuICAgICk7XG4gICAgYXNzZXJ0LmVxdWFsKHNlZW5bMV0ub3B0aW9ucz8ubWV0aG9kLCBcIlBPU1RcIik7XG4gICAgYXNzZXJ0LmRlZXBFcXVhbChKU09OLnBhcnNlKFN0cmluZyhzZWVuWzFdLm9wdGlvbnM/LmJvZHkpKSwge1xuICAgICAgbm90aWZpY2F0aW9uX2lkczogbWVtYmVycyxcbiAgICB9KTtcbiAgICBhc3NlcnQuZXF1YWwoXG4gICAgICBuZXcgSGVhZGVycyhzZWVuWzFdLm9wdGlvbnM/LmhlYWRlcnMpLmdldChcIkF1dGhvcml6YXRpb25cIiksXG4gICAgICBcIkJlYXJlciBkaWdlc3QtdGVzdC10b2tlblwiLFxuICAgICk7XG4gICAgYXNzZXJ0LmVxdWFsKFxuICAgICAgbmV3IEhlYWRlcnMoc2VlblsxXS5vcHRpb25zPy5oZWFkZXJzKS5nZXQoXCJDb250ZW50LVR5cGVcIiksXG4gICAgICBcImFwcGxpY2F0aW9uL2pzb25cIixcbiAgICApO1xuICAgIGFzc2VydC5lcXVhbChzZWVuWzFdLm9wdGlvbnM/LmNyZWRlbnRpYWxzLCBcIm9taXRcIik7XG4gICAgYXNzZXJ0LmVxdWFsKHNlZW5bMV0ub3B0aW9ucz8ucmVkaXJlY3QsIFwiZXJyb3JcIik7XG4gICAgYXNzZXJ0LnRocm93cygoKSA9PlxuICAgICAgY2xpZW50LnJlYWROb3RpZmljYXRpb25EaWdlc3QoXCIuLi9hbm90aGVyLW93bmVyXCIsIG1lbWJlcnMpLFxuICAgICk7XG4gICAgYXNzZXJ0LmVxdWFsKHNlZW4ubGVuZ3RoLCAyKTtcbiAgfSBmaW5hbGx5IHtcbiAgICBnbG9iYWxUaGlzLmZldGNoID0gb3JpZ2luYWw7XG4gIH1cbn0pO1xuXG50ZXN0KFwic291cmNlIHVwbG9hZHMgYWNjZXB0IGFsbCBzaXggYWR2ZXJ0aXNlZCBmb3JtYXRzIHdpdGhvdXQgYWNjZXB0aW5nIHVua25vd24gZXh0ZW5zaW9uc1wiLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IG9yaWdpbmFsID0gZ2xvYmFsVGhpcy5mZXRjaDtcbiAgY29uc3Qgc2VlbjogQXJyYXk8eyB1cmw6IHN0cmluZzsgb3B0aW9ucz86IFJlcXVlc3RJbml0IH0+ID0gW107XG4gIGNvbnN0IGlkID0gXCIwMDAwMDAwMC0wMDAwLTQwMDAtODAwMC0wMDAwMDAwMDAwMDFcIjtcbiAgY29uc3QgYnl0ZXMgPSBVaW50OEFycmF5LmZyb20oWzY1LCA0NCwgNjYsIDEwXSk7XG4gIGNvbnN0IGZpbGUgPSAobmFtZTogc3RyaW5nLCBzaXplID0gYnl0ZXMuYnl0ZUxlbmd0aCkgPT5cbiAgICAoe1xuICAgICAgbmFtZSxcbiAgICAgIHNpemUsXG4gICAgICBhcnJheUJ1ZmZlcjogYXN5bmMgKCkgPT4gYnl0ZXMuYnVmZmVyLFxuICAgIH0pIGFzIHVua25vd24gYXMgRmlsZTtcbiAgZ2xvYmFsVGhpcy5mZXRjaCA9IChhc3luYyAodXJsLCBvcHRpb25zKSA9PiB7XG4gICAgc2Vlbi5wdXNoKHsgdXJsOiBTdHJpbmcodXJsKSwgb3B0aW9ucyB9KTtcbiAgICByZXR1cm4gbmV3IFJlc3BvbnNlKEpTT04uc3RyaW5naWZ5KHsgaWQgfSksIHtcbiAgICAgIHN0YXR1czogMjAwLFxuICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgIH0pO1xuICB9KSBhcyB0eXBlb2YgZmV0Y2g7XG4gIHRyeSB7XG4gICAgY29uc3QgY2xpZW50ID0gbmV3IENvd29ya2VyQ2xpZW50KFxuICAgICAgXCIvYmFja2VuZFwiLFxuICAgICAgYXN5bmMgKCkgPT4gXCJvd25lci10ZXN0LXRva2VuXCIsXG4gICAgKTtcbiAgICBmb3IgKGNvbnN0IGV4dGVuc2lvbiBvZiBbXCJ0eHRcIiwgXCJkb2N4XCIsIFwicGRmXCIsIFwiY3N2XCIsIFwieGxzeFwiLCBcInBwdHhcIl0pIHtcbiAgICAgIGNvbnN0IG5hbWUgPSBcInNhbXBsZS5cIiArIGV4dGVuc2lvbjtcbiAgICAgIGNvbnN0IHJlc3VsdCA9IGF3YWl0IGNsaWVudC51cGxvYWQoZmlsZShuYW1lKSk7XG4gICAgICBhc3NlcnQuZXF1YWwocmVzdWx0LmlkLCBpZCk7XG4gICAgICBjb25zdCBjcmVhdGlvbiA9IHNlZW5bc2Vlbi5sZW5ndGggLSAyXTtcbiAgICAgIGNvbnN0IGNvbnRlbnQgPSBzZWVuW3NlZW4ubGVuZ3RoIC0gMV07XG4gICAgICBhc3NlcnQuZXF1YWwoY3JlYXRpb24udXJsLCBcIi9iYWNrZW5kL2FwaS92MS9kb2N1bWVudHNcIik7XG4gICAgICBhc3NlcnQuZXF1YWwoY3JlYXRpb24ub3B0aW9ucz8ubWV0aG9kLCBcIlBPU1RcIik7XG4gICAgICBjb25zdCBtZXRhZGF0YSA9IEpTT04ucGFyc2UoU3RyaW5nKGNyZWF0aW9uLm9wdGlvbnM/LmJvZHkpKTtcbiAgICAgIGFzc2VydC5lcXVhbChtZXRhZGF0YS5maWxlbmFtZSwgbmFtZSk7XG4gICAgICBhc3NlcnQuZXF1YWwobWV0YWRhdGEuYnl0ZV9zaXplLCBieXRlcy5ieXRlTGVuZ3RoKTtcbiAgICAgIGFzc2VydC5lcXVhbChcbiAgICAgICAgbWV0YWRhdGEuc2hhMjU2LFxuICAgICAgICBjcmVhdGVIYXNoKFwic2hhMjU2XCIpLnVwZGF0ZShieXRlcykuZGlnZXN0KFwiaGV4XCIpLFxuICAgICAgKTtcbiAgICAgIGFzc2VydC5lcXVhbChjb250ZW50LnVybCwgYC9iYWNrZW5kL2FwaS92MS9kb2N1bWVudHMvJHtpZH0vY29udGVudGApO1xuICAgICAgYXNzZXJ0LmVxdWFsKGNvbnRlbnQub3B0aW9ucz8ubWV0aG9kLCBcIlBVVFwiKTtcbiAgICAgIGFzc2VydC5lcXVhbChjb250ZW50Lm9wdGlvbnM/LmJvZHkgaW5zdGFuY2VvZiBPYmplY3QsIHRydWUpO1xuICAgICAgYXNzZXJ0LmVxdWFsKFxuICAgICAgICBuZXcgSGVhZGVycyhjb250ZW50Lm9wdGlvbnM/LmhlYWRlcnMpLmdldChcIkF1dGhvcml6YXRpb25cIiksXG4gICAgICAgIFwiQmVhcmVyIG93bmVyLXRlc3QtdG9rZW5cIixcbiAgICAgICk7XG4gICAgfVxuICAgIGFzc2VydC5lcXVhbChzZWVuLmxlbmd0aCwgMTIpO1xuICAgIGZvciAoY29uc3QgbmFtZSBvZiBbXCJzYW1wbGUuY3N2LmV4ZVwiLCBcInNhbXBsZS5zdmdcIiwgXCJzYW1wbGUueGxzbVwiXSkge1xuICAgICAgYXdhaXQgYXNzZXJ0LnJlamVjdHMoXG4gICAgICAgIGNsaWVudC51cGxvYWQoZmlsZShuYW1lKSksXG4gICAgICAgIChlcnJvcikgPT4gZXJyb3IgaW5zdGFuY2VvZiBXb3Jrc3BhY2VFcnJvcixcbiAgICAgICk7XG4gICAgfVxuICAgIGF3YWl0IGFzc2VydC5yZWplY3RzKFxuICAgICAgY2xpZW50LnVwbG9hZChmaWxlKFwic2FtcGxlLmNzdlwiLCAwKSksXG4gICAgICAoZXJyb3IpID0+IGVycm9yIGluc3RhbmNlb2YgV29ya3NwYWNlRXJyb3IsXG4gICAgKTtcbiAgICBhd2FpdCBhc3NlcnQucmVqZWN0cyhcbiAgICAgIGNsaWVudC51cGxvYWQoZmlsZShcInNhbXBsZS5jc3ZcIiwgOCAqIDEwMjQgKiAxMDI0ICsgMSkpLFxuICAgICAgKGVycm9yKSA9PiBlcnJvciBpbnN0YW5jZW9mIFdvcmtzcGFjZUVycm9yLFxuICAgICk7XG4gICAgYXNzZXJ0LmVxdWFsKFxuICAgICAgc2Vlbi5sZW5ndGgsXG4gICAgICAxMixcbiAgICAgIFwicmVqZWN0ZWQgc291cmNlcyBuZXZlciByZXF1ZXN0IHVwbG9hZCBjcmVkZW50aWFsc1wiLFxuICAgICk7XG4gIH0gZmluYWxseSB7XG4gICAgZ2xvYmFsVGhpcy5mZXRjaCA9IG9yaWdpbmFsO1xuICB9XG59KTtcblxudGVzdChcIldyaXRpbmcgdXBsb2FkIGNhcnJpZXMgb25lIHBlcnNpc3RlZCBpZGVudGl0eSB3aXRoIHRoZSBleGFjdCBieXRlcyBvbiBldmVyeSByZXRyeVwiLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IG9yaWdpbmFsID0gZ2xvYmFsVGhpcy5mZXRjaDtcbiAgY29uc3Qgc2VlbjogQXJyYXk8eyB1cmw6IHN0cmluZzsgb3B0aW9ucz86IFJlcXVlc3RJbml0IH0+ID0gW107XG4gIGNvbnN0IGlkID0gXCIwMDAwMDAwMC0wMDAwLTQwMDAtODAwMC0wMDAwMDAwMDAwMDFcIjtcbiAgY29uc3QgZmlsZSA9IG5ldyBGaWxlKFtcIlx1MDlBQ1x1MDlCRVx1MDk4Mlx1MDlCMlx1MDlCRSBleGFjdCBjb3B5XFxuXCJdLCBcImVkaXRlZC50eHRcIiwge1xuICAgIHR5cGU6IFwidGV4dC9wbGFpblwiLFxuICB9KTtcbiAgZ2xvYmFsVGhpcy5mZXRjaCA9IChhc3luYyAodXJsLCBvcHRpb25zKSA9PiB7XG4gICAgc2Vlbi5wdXNoKHsgdXJsOiBTdHJpbmcodXJsKSwgb3B0aW9ucyB9KTtcbiAgICByZXR1cm4gbmV3IFJlc3BvbnNlKEpTT04uc3RyaW5naWZ5KHsgaWQsIHZlcnNpb25faWQ6IGlkIH0pLCB7XG4gICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgfSk7XG4gIH0pIGFzIHR5cGVvZiBmZXRjaDtcbiAgdHJ5IHtcbiAgICBjb25zdCBjbGllbnQgPSBuZXcgQ293b3JrZXJDbGllbnQoXG4gICAgICBcIi9iYWNrZW5kXCIsXG4gICAgICBhc3luYyAoKSA9PiBcIndyaXRpbmctb3duZXItdG9rZW5cIixcbiAgICApO1xuICAgIGF3YWl0IGNsaWVudC51cGxvYWQoZmlsZSwgXCJwZXJzaXN0ZWQtdXBsb2FkLXJlcXVlc3RcIik7XG4gICAgYXdhaXQgY2xpZW50LnVwbG9hZChmaWxlLCBcInBlcnNpc3RlZC11cGxvYWQtcmVxdWVzdFwiKTtcbiAgICBhc3NlcnQuZXF1YWwoc2Vlbi5sZW5ndGgsIDQpO1xuICAgIGZvciAoY29uc3QgaW5kZXggb2YgWzAsIDJdKSB7XG4gICAgICBhc3NlcnQuZXF1YWwoXG4gICAgICAgIG5ldyBIZWFkZXJzKHNlZW5baW5kZXhdLm9wdGlvbnM/LmhlYWRlcnMpLmdldChcIklkZW1wb3RlbmN5LUtleVwiKSxcbiAgICAgICAgXCJwZXJzaXN0ZWQtdXBsb2FkLXJlcXVlc3RcIixcbiAgICAgICk7XG4gICAgICBhc3NlcnQuZGVlcEVxdWFsKEpTT04ucGFyc2UoU3RyaW5nKHNlZW5baW5kZXhdLm9wdGlvbnM/LmJvZHkpKSwge1xuICAgICAgICBmaWxlbmFtZTogZmlsZS5uYW1lLFxuICAgICAgICBieXRlX3NpemU6IGZpbGUuc2l6ZSxcbiAgICAgICAgc2hhMjU2OiBjcmVhdGVIYXNoKFwic2hhMjU2XCIpXG4gICAgICAgICAgLnVwZGF0ZShhd2FpdCBmaWxlLnRleHQoKSlcbiAgICAgICAgICAuZGlnZXN0KFwiaGV4XCIpLFxuICAgICAgfSk7XG4gICAgICBhc3NlcnQuZXF1YWwoc2VlbltpbmRleCArIDFdLm9wdGlvbnM/LmJvZHksIGZpbGUpO1xuICAgIH1cbiAgICBhd2FpdCBhc3NlcnQucmVqZWN0cyhjbGllbnQudXBsb2FkKGZpbGUsIFwiYmFkIGtleVwiKSwgL3JlcXVlc3Qga2V5L2kpO1xuICAgIGFzc2VydC5lcXVhbChzZWVuLmxlbmd0aCwgNCk7XG4gIH0gZmluYWxseSB7XG4gICAgZ2xvYmFsVGhpcy5mZXRjaCA9IG9yaWdpbmFsO1xuICB9XG59KTtcblxudGVzdChcIldyaXRpbmcgbWV0YWRhdGEgcmVhZHMgdXNlIGRpcmVjdCBvd25lZCBlbmRwb2ludHMgYW5kIHByZXNlcnZlIHByZWNpc2UgcHJvamVjdCBjb25mbGljdHNcIiwgYXN5bmMgKCkgPT4ge1xuICBjb25zdCBvcmlnaW5hbCA9IGdsb2JhbFRoaXMuZmV0Y2g7XG4gIGNvbnN0IHNlZW46IEFycmF5PHsgdXJsOiBzdHJpbmc7IG9wdGlvbnM/OiBSZXF1ZXN0SW5pdCB9PiA9IFtdO1xuICBjb25zdCBpZCA9IFwiMDAwMDAwMDAtMDAwMC00MDAwLTgwMDAtMDAwMDAwMDAwMDAxXCI7XG4gIGdsb2JhbFRoaXMuZmV0Y2ggPSAoYXN5bmMgKHVybCwgb3B0aW9ucykgPT4ge1xuICAgIHNlZW4ucHVzaCh7IHVybDogU3RyaW5nKHVybCksIG9wdGlvbnMgfSk7XG4gICAgcmV0dXJuIG5ldyBSZXNwb25zZShcbiAgICAgIEpTT04uc3RyaW5naWZ5KFxuICAgICAgICBvcHRpb25zPy5tZXRob2QgPT09IFwiUE9TVFwiXG4gICAgICAgICAgPyB7XG4gICAgICAgICAgICAgIGVycm9yOiB7XG4gICAgICAgICAgICAgICAgY29kZTogXCJwcm9qZWN0X3JldmlzaW9uX2NvbmZsaWN0XCIsXG4gICAgICAgICAgICAgICAgbWVzc2FnZTogXCJQcm9qZWN0IGNoYW5nZWQuXCIsXG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB9XG4gICAgICAgICAgOiB7IGlkIH0sXG4gICAgICApLFxuICAgICAge1xuICAgICAgICBzdGF0dXM6IG9wdGlvbnM/Lm1ldGhvZCA9PT0gXCJQT1NUXCIgPyA0MDkgOiAyMDAsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSkgYXMgdHlwZW9mIGZldGNoO1xuICB0cnkge1xuICAgIGNvbnN0IGNsaWVudCA9IG5ldyBDb3dvcmtlckNsaWVudChcbiAgICAgIFwiL2JhY2tlbmRcIixcbiAgICAgIGFzeW5jICgpID0+IFwibWV0YWRhdGEtb3duZXItdG9rZW5cIixcbiAgICApO1xuICAgIGF3YWl0IGNsaWVudC5hcnRpZmFjdChpZCk7XG4gICAgYXdhaXQgY2xpZW50LmRvY3VtZW50KGlkKTtcbiAgICBhd2FpdCBjbGllbnQuY29udmVyc2F0aW9uKGlkKTtcbiAgICBhc3NlcnQuZGVlcEVxdWFsKFxuICAgICAgc2Vlbi5tYXAoKGl0ZW0pID0+IGl0ZW0udXJsKSxcbiAgICAgIFtcImFydGlmYWN0c1wiLCBcImRvY3VtZW50c1wiLCBcImNvbnZlcnNhdGlvbnNcIl0ubWFwKFxuICAgICAgICAoa2luZCkgPT4gYC9iYWNrZW5kL2FwaS92MS8ke2tpbmR9LyR7aWR9YCxcbiAgICAgICksXG4gICAgKTtcbiAgICBmb3IgKGNvbnN0IHJlcXVlc3Qgb2Ygc2Vlbikge1xuICAgICAgYXNzZXJ0LmVxdWFsKFxuICAgICAgICBuZXcgSGVhZGVycyhyZXF1ZXN0Lm9wdGlvbnM/LmhlYWRlcnMpLmdldChcIkF1dGhvcml6YXRpb25cIiksXG4gICAgICAgIFwiQmVhcmVyIG1ldGFkYXRhLW93bmVyLXRva2VuXCIsXG4gICAgICApO1xuICAgICAgYXNzZXJ0LmVxdWFsKHJlcXVlc3Qub3B0aW9ucz8ucmVkaXJlY3QsIFwiZXJyb3JcIik7XG4gICAgICBhc3NlcnQuZXF1YWwocmVxdWVzdC5vcHRpb25zPy5jcmVkZW50aWFscywgXCJvbWl0XCIpO1xuICAgIH1cbiAgICBhc3NlcnQudGhyb3dzKCgpID0+IGNsaWVudC5hcnRpZmFjdChcIi4uL2ZvcmVpZ24tYXJ0aWZhY3RcIikpO1xuICAgIGF3YWl0IGFzc2VydC5yZWplY3RzKFxuICAgICAgY2xpZW50LmxpbmtQcm9qZWN0UmVzb3VyY2UoaWQsIFwiY29udmVyc2F0aW9uXCIsIGlkLCA3KSxcbiAgICAgIChlcnJvcikgPT5cbiAgICAgICAgZXJyb3IgaW5zdGFuY2VvZiBXb3Jrc3BhY2VFcnJvciAmJlxuICAgICAgICBlcnJvci5zdGF0dXMgPT09IDQwOSAmJlxuICAgICAgICBlcnJvci5jb2RlID09PSBcInByb2plY3RfcmV2aXNpb25fY29uZmxpY3RcIixcbiAgICApO1xuICB9IGZpbmFsbHkge1xuICAgIGdsb2JhbFRoaXMuZmV0Y2ggPSBvcmlnaW5hbDtcbiAgfVxufSk7XG5cbnRlc3QoXCJlbXB0eSBUWFQgY29kZSBzbmFwc2hvdHMgdXBsb2FkIGV4YWN0IHplcm8gYnl0ZXMgYW5kIHJldGFpbiB0aGUgb3duZXIgdG9rZW5cIiwgYXN5bmMgKCkgPT4ge1xuICBjb25zdCBvcmlnaW5hbCA9IGdsb2JhbFRoaXMuZmV0Y2g7XG4gIGNvbnN0IHNlZW46IEFycmF5PHsgdXJsOiBzdHJpbmc7IG9wdGlvbnM/OiBSZXF1ZXN0SW5pdCB9PiA9IFtdO1xuICBjb25zdCBpZCA9IFwiMDAwMDAwMDAtMDAwMC00MDAwLTgwMDAtMDAwMDAwMDAwMDAxXCI7XG4gIGdsb2JhbFRoaXMuZmV0Y2ggPSAoYXN5bmMgKHVybCwgb3B0aW9ucykgPT4ge1xuICAgIHNlZW4ucHVzaCh7IHVybDogU3RyaW5nKHVybCksIG9wdGlvbnMgfSk7XG4gICAgcmV0dXJuIG5ldyBSZXNwb25zZShKU09OLnN0cmluZ2lmeSh7IGlkIH0pLCB7XG4gICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgfSk7XG4gIH0pIGFzIHR5cGVvZiBmZXRjaDtcbiAgdHJ5IHtcbiAgICBjb25zdCBjbGllbnQgPSBuZXcgQ293b3JrZXJDbGllbnQoXG4gICAgICBcIi9iYWNrZW5kXCIsXG4gICAgICBhc3luYyAoKSA9PiBcIm93bmVyLXRlc3QtdG9rZW5cIixcbiAgICApO1xuICAgIGNvbnN0IHNvdXJjZSA9IG5ldyBGaWxlKFtdLCBcInBhY2thZ2VfX2luaXRfXy5weS50eHRcIiwge1xuICAgICAgdHlwZTogXCJ0ZXh0L3BsYWluXCIsXG4gICAgfSk7XG4gICAgYXNzZXJ0LmVxdWFsKChhd2FpdCBjbGllbnQudXBsb2FkKHNvdXJjZSkpLmlkLCBpZCk7XG4gICAgYXNzZXJ0LmVxdWFsKHNlZW4ubGVuZ3RoLCAyKTtcbiAgICBhc3NlcnQuZGVlcEVxdWFsKEpTT04ucGFyc2UoU3RyaW5nKHNlZW5bMF0ub3B0aW9ucz8uYm9keSkpLCB7XG4gICAgICBmaWxlbmFtZTogc291cmNlLm5hbWUsXG4gICAgICBieXRlX3NpemU6IDAsXG4gICAgICBzaGEyNTY6IGNyZWF0ZUhhc2goXCJzaGEyNTZcIikudXBkYXRlKFwiXCIpLmRpZ2VzdChcImhleFwiKSxcbiAgICB9KTtcbiAgICBhc3NlcnQuZXF1YWwoc2VlblsxXS5vcHRpb25zPy5ib2R5LCBzb3VyY2UpO1xuICAgIGFzc2VydC5lcXVhbChcbiAgICAgIG5ldyBIZWFkZXJzKHNlZW5bMV0ub3B0aW9ucz8uaGVhZGVycykuZ2V0KFwiQXV0aG9yaXphdGlvblwiKSxcbiAgICAgIFwiQmVhcmVyIG93bmVyLXRlc3QtdG9rZW5cIixcbiAgICApO1xuICB9IGZpbmFsbHkge1xuICAgIGdsb2JhbFRoaXMuZmV0Y2ggPSBvcmlnaW5hbDtcbiAgfVxufSk7XG5cbmZvciAoY29uc3QgW2ZpbGVuYW1lLCBraW5kLCBib2R5XSBvZiBbXG4gIFtcInBhY2thZ2VfX2luaXRfXy5weS50eHRcIiwgXCJ0eHRcIiwgXCJcIl0sXG4gIFtcImxlZ2FjeS1lbXB0eS5UWFRcIiwgdW5kZWZpbmVkLCBcIlwiXSxcbiAgW1wiZXhpc3RpbmcucGRmXCIsIFwicGRmXCIsIFwiJVBERi1jb250cm9sbGVkXCJdLFxuXSBhcyBjb25zdCkge1xuICB0ZXN0KGBzb3VyY2UgZG93bmxvYWQgcHJlc2VydmVzIGV4YWN0IGJ5dGVzIGFuZCBvd25lciBhdXRoZW50aWNhdGlvbiBmb3IgJHtmaWxlbmFtZX1gLCBhc3luYyAoKSA9PiB7XG4gICAgY29uc3Qgb3JpZ2luYWxGZXRjaCA9IGdsb2JhbFRoaXMuZmV0Y2g7XG4gICAgY29uc3Qgb3JpZ2luYWxEb2N1bWVudCA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IoXG4gICAgICBnbG9iYWxUaGlzLFxuICAgICAgXCJkb2N1bWVudFwiLFxuICAgICk7XG4gICAgY29uc3Qgb3JpZ2luYWxDcmVhdGUgPSBVUkwuY3JlYXRlT2JqZWN0VVJMO1xuICAgIGNvbnN0IG9yaWdpbmFsUmV2b2tlID0gVVJMLnJldm9rZU9iamVjdFVSTDtcbiAgICBjb25zdCBvcmlnaW5hbFRpbWVvdXQgPSBnbG9iYWxUaGlzLnNldFRpbWVvdXQ7XG4gICAgY29uc3QgcmVxdWVzdHM6IEFycmF5PHsgdXJsOiBzdHJpbmc7IG9wdGlvbnM/OiBSZXF1ZXN0SW5pdCB9PiA9IFtdO1xuICAgIGNvbnN0IGJsb2JzOiBCbG9iW10gPSBbXTtcbiAgICBjb25zdCByZXZva2VkOiBzdHJpbmdbXSA9IFtdO1xuICAgIGxldCBjbGVhbnVwOiAoKCkgPT4gdm9pZCkgfCB1bmRlZmluZWQ7XG4gICAgbGV0IGNsaWNrZWQgPSAwO1xuICAgIGxldCByZW1vdmVkID0gMDtcbiAgICBsZXQgYXBwZW5kZWQgPSAwO1xuICAgIGNvbnN0IGFuY2hvciA9IHtcbiAgICAgIGhyZWY6IFwiXCIsXG4gICAgICBkb3dubG9hZDogXCJcIixcbiAgICAgIHJlbDogXCJcIixcbiAgICAgIGNsaWNrOiAoKSA9PiB7XG4gICAgICAgIGNsaWNrZWQgKz0gMTtcbiAgICAgIH0sXG4gICAgICByZW1vdmU6ICgpID0+IHtcbiAgICAgICAgcmVtb3ZlZCArPSAxO1xuICAgICAgfSxcbiAgICB9O1xuICAgIGNvbnN0IGlkID0gXCIwMDAwMDAwMC0wMDAwLTQwMDAtODAwMC0wMDAwMDAwMDAwMDFcIjtcbiAgICBjb25zdCBieXRlcyA9IG5ldyBUZXh0RW5jb2RlcigpLmVuY29kZShib2R5KTtcbiAgICBnbG9iYWxUaGlzLmZldGNoID0gKGFzeW5jICh1cmwsIG9wdGlvbnMpID0+IHtcbiAgICAgIHJlcXVlc3RzLnB1c2goeyB1cmw6IFN0cmluZyh1cmwpLCBvcHRpb25zIH0pO1xuICAgICAgcmV0dXJuIG5ldyBSZXNwb25zZShieXRlcyk7XG4gICAgfSkgYXMgdHlwZW9mIGZldGNoO1xuICAgIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShnbG9iYWxUaGlzLCBcImRvY3VtZW50XCIsIHtcbiAgICAgIGNvbmZpZ3VyYWJsZTogdHJ1ZSxcbiAgICAgIHZhbHVlOiB7XG4gICAgICAgIGNyZWF0ZUVsZW1lbnQ6ICh0YWc6IHN0cmluZykgPT4ge1xuICAgICAgICAgIGFzc2VydC5lcXVhbCh0YWcsIFwiYVwiKTtcbiAgICAgICAgICByZXR1cm4gYW5jaG9yO1xuICAgICAgICB9LFxuICAgICAgICBib2R5OiB7XG4gICAgICAgICAgYXBwZW5kOiAodmFsdWU6IHVua25vd24pID0+IHtcbiAgICAgICAgICAgIGFzc2VydC5lcXVhbCh2YWx1ZSwgYW5jaG9yKTtcbiAgICAgICAgICAgIGFwcGVuZGVkICs9IDE7XG4gICAgICAgICAgfSxcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgfSk7XG4gICAgVVJMLmNyZWF0ZU9iamVjdFVSTCA9IChibG9iKSA9PiB7XG4gICAgICBibG9icy5wdXNoKGJsb2IgYXMgQmxvYik7XG4gICAgICByZXR1cm4gXCJibG9iOmNvbnRyb2xsZWQtc291cmNlXCI7XG4gICAgfTtcbiAgICBVUkwucmV2b2tlT2JqZWN0VVJMID0gKHZhbHVlKSA9PiB7XG4gICAgICByZXZva2VkLnB1c2godmFsdWUpO1xuICAgIH07XG4gICAgZ2xvYmFsVGhpcy5zZXRUaW1lb3V0ID0gKChcbiAgICAgIGhhbmRsZXI6IFRpbWVySGFuZGxlcixcbiAgICAgIHRpbWVvdXQ/OiBudW1iZXIsXG4gICAgICAuLi5hcmdzOiB1bmtub3duW11cbiAgICApID0+IHtcbiAgICAgIGlmICh0aW1lb3V0ID09PSAxMDAwMCkge1xuICAgICAgICBjbGVhbnVwID0gaGFuZGxlciBhcyAoKSA9PiB2b2lkO1xuICAgICAgICByZXR1cm4gMDtcbiAgICAgIH1cbiAgICAgIHJldHVybiBvcmlnaW5hbFRpbWVvdXQoaGFuZGxlciwgdGltZW91dCwgLi4uYXJncyk7XG4gICAgfSkgYXMgdHlwZW9mIHNldFRpbWVvdXQ7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGNsaWVudCA9IG5ldyBDb3dvcmtlckNsaWVudChcbiAgICAgICAgXCIvYmFja2VuZFwiLFxuICAgICAgICBhc3luYyAoKSA9PiBcIm93bmVyLWRvd25sb2FkLXRva2VuXCIsXG4gICAgICApO1xuICAgICAgYXdhaXQgY2xpZW50LmRvd25sb2FkU291cmNlRG9jdW1lbnQoe1xuICAgICAgICBpZCxcbiAgICAgICAgZmlsZW5hbWUsXG4gICAgICAgIGtpbmQsXG4gICAgICAgIHN0YXRlOiBcInVwbG9hZGVkXCIsXG4gICAgICAgIGJ5dGVfc2l6ZTogYnl0ZXMubGVuZ3RoLFxuICAgICAgICBzaGEyNTY6IGNyZWF0ZUhhc2goXCJzaGEyNTZcIikudXBkYXRlKGJ5dGVzKS5kaWdlc3QoXCJoZXhcIiksXG4gICAgICB9KTtcbiAgICAgIGFzc2VydC5lcXVhbChyZXF1ZXN0cy5sZW5ndGgsIDEpO1xuICAgICAgYXNzZXJ0LmVxdWFsKHJlcXVlc3RzWzBdLnVybCwgYC9iYWNrZW5kL2FwaS92MS9kb2N1bWVudHMvJHtpZH0vY29udGVudGApO1xuICAgICAgYXNzZXJ0LmVxdWFsKFxuICAgICAgICBuZXcgSGVhZGVycyhyZXF1ZXN0c1swXS5vcHRpb25zPy5oZWFkZXJzKS5nZXQoXCJBdXRob3JpemF0aW9uXCIpLFxuICAgICAgICBcIkJlYXJlciBvd25lci1kb3dubG9hZC10b2tlblwiLFxuICAgICAgKTtcbiAgICAgIGFzc2VydC5lcXVhbChyZXF1ZXN0c1swXS5vcHRpb25zPy5jcmVkZW50aWFscywgXCJvbWl0XCIpO1xuICAgICAgYXNzZXJ0LmVxdWFsKHJlcXVlc3RzWzBdLm9wdGlvbnM/LnJlZGlyZWN0LCBcImVycm9yXCIpO1xuICAgICAgYXNzZXJ0LmVxdWFsKHJlcXVlc3RzWzBdLm9wdGlvbnM/LmNhY2hlLCBcIm5vLXN0b3JlXCIpO1xuICAgICAgYXNzZXJ0LmVxdWFsKGJsb2JzLmxlbmd0aCwgMSk7XG4gICAgICBhc3NlcnQuZGVlcEVxdWFsKG5ldyBVaW50OEFycmF5KGF3YWl0IGJsb2JzWzBdLmFycmF5QnVmZmVyKCkpLCBieXRlcyk7XG4gICAgICBhc3NlcnQuZGVlcEVxdWFsKFthcHBlbmRlZCwgY2xpY2tlZCwgcmVtb3ZlZF0sIFsxLCAxLCAxXSk7XG4gICAgICBhc3NlcnQuZXF1YWwoYW5jaG9yLmhyZWYsIFwiYmxvYjpjb250cm9sbGVkLXNvdXJjZVwiKTtcbiAgICAgIGFzc2VydC5lcXVhbChhbmNob3IuZG93bmxvYWQsIGZpbGVuYW1lKTtcbiAgICAgIGFzc2VydC5lcXVhbChhbmNob3IucmVsLCBcIm5vcmVmZXJyZXJcIik7XG4gICAgICBhc3NlcnQub2soY2xlYW51cCk7XG4gICAgICBjbGVhbnVwKCk7XG4gICAgICBhc3NlcnQuZGVlcEVxdWFsKHJldm9rZWQsIFtcImJsb2I6Y29udHJvbGxlZC1zb3VyY2VcIl0pO1xuICAgIH0gZmluYWxseSB7XG4gICAgICBnbG9iYWxUaGlzLmZldGNoID0gb3JpZ2luYWxGZXRjaDtcbiAgICAgIGlmIChvcmlnaW5hbERvY3VtZW50KVxuICAgICAgICBPYmplY3QuZGVmaW5lUHJvcGVydHkoZ2xvYmFsVGhpcywgXCJkb2N1bWVudFwiLCBvcmlnaW5hbERvY3VtZW50KTtcbiAgICAgIGVsc2UgUmVmbGVjdC5kZWxldGVQcm9wZXJ0eShnbG9iYWxUaGlzLCBcImRvY3VtZW50XCIpO1xuICAgICAgVVJMLmNyZWF0ZU9iamVjdFVSTCA9IG9yaWdpbmFsQ3JlYXRlO1xuICAgICAgVVJMLnJldm9rZU9iamVjdFVSTCA9IG9yaWdpbmFsUmV2b2tlO1xuICAgICAgZ2xvYmFsVGhpcy5zZXRUaW1lb3V0ID0gb3JpZ2luYWxUaW1lb3V0O1xuICAgIH1cbiAgfSk7XG59XG5cbnRlc3QoXCJzb3VyY2UgZG93bmxvYWQgcmVqZWN0cyBpbnZhbGlkIHNpemVzIGFuZCBlbXB0eSBub24tVFhUIGRvY3VtZW50cyBiZWZvcmUgcmVxdWVzdGluZyBjb250ZW50XCIsIGFzeW5jICgpID0+IHtcbiAgY29uc3Qgb3JpZ2luYWwgPSBnbG9iYWxUaGlzLmZldGNoO1xuICBsZXQgcmVxdWVzdHMgPSAwO1xuICBnbG9iYWxUaGlzLmZldGNoID0gKGFzeW5jICgpID0+IHtcbiAgICByZXF1ZXN0cyArPSAxO1xuICAgIHJldHVybiBuZXcgUmVzcG9uc2UoKTtcbiAgfSkgYXMgdHlwZW9mIGZldGNoO1xuICB0cnkge1xuICAgIGNvbnN0IGNsaWVudCA9IG5ldyBDb3dvcmtlckNsaWVudChcbiAgICAgIFwiL2JhY2tlbmRcIixcbiAgICAgIGFzeW5jICgpID0+IFwib3duZXItZG93bmxvYWQtdG9rZW5cIixcbiAgICApO1xuICAgIGNvbnN0IHNvdXJjZSA9IHtcbiAgICAgIGlkOiBcIjAwMDAwMDAwLTAwMDAtNDAwMC04MDAwLTAwMDAwMDAwMDAwMVwiLFxuICAgICAgZmlsZW5hbWU6IFwic291cmNlLnR4dFwiLFxuICAgICAga2luZDogXCJ0eHRcIixcbiAgICAgIHN0YXRlOiBcInVwbG9hZGVkXCIsXG4gICAgICBieXRlX3NpemU6IDAsXG4gICAgfTtcbiAgICBmb3IgKGNvbnN0IGJ5dGVfc2l6ZSBvZiBbLTEsIDggKiAxMDI0ICogMTAyNCArIDEsIE51bWJlci5OYU4sIDAuNV0pIHtcbiAgICAgIGF3YWl0IGFzc2VydC5yZWplY3RzKFxuICAgICAgICBjbGllbnQuZG93bmxvYWRTb3VyY2VEb2N1bWVudCh7IC4uLnNvdXJjZSwgYnl0ZV9zaXplIH0pLFxuICAgICAgICAvZG93bmxvYWQgbGltaXQvLFxuICAgICAgKTtcbiAgICB9XG4gICAgZm9yIChjb25zdCBraW5kIG9mIFtcInBkZlwiLCBcImRvY3hcIiwgXCJjc3ZcIiwgXCJ4bHN4XCIsIFwicHB0eFwiXSkge1xuICAgICAgYXdhaXQgYXNzZXJ0LnJlamVjdHMoXG4gICAgICAgIGNsaWVudC5kb3dubG9hZFNvdXJjZURvY3VtZW50KHtcbiAgICAgICAgICAuLi5zb3VyY2UsXG4gICAgICAgICAgZmlsZW5hbWU6IGBzb3VyY2UuJHtraW5kfWAsXG4gICAgICAgICAga2luZCxcbiAgICAgICAgfSksXG4gICAgICAgIC9kb3dubG9hZCBsaW1pdC8sXG4gICAgICApO1xuICAgIH1cbiAgICBhd2FpdCBhc3NlcnQucmVqZWN0cyhcbiAgICAgIGNsaWVudC5kb3dubG9hZFNvdXJjZURvY3VtZW50KHsgLi4uc291cmNlLCBraW5kOiBcInBkZlwiIH0pLFxuICAgICAgL2Rvd25sb2FkIGxpbWl0LyxcbiAgICApO1xuICAgIGFzc2VydC5lcXVhbChyZXF1ZXN0cywgMCk7XG4gIH0gZmluYWxseSB7XG4gICAgZ2xvYmFsVGhpcy5mZXRjaCA9IG9yaWdpbmFsO1xuICB9XG59KTtcblxudGVzdChcImFuIGVtcHR5IFRYVCBkb3dubG9hZCByZWplY3RzIGEgbm9uZW1wdHkgcmVzcG9uc2UgYmVmb3JlIGNyZWF0aW5nIGEgYnJvd3NlciBkb3dubG9hZFwiLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IG9yaWdpbmFsRmV0Y2ggPSBnbG9iYWxUaGlzLmZldGNoO1xuICBjb25zdCBvcmlnaW5hbENyZWF0ZSA9IFVSTC5jcmVhdGVPYmplY3RVUkw7XG4gIGxldCByZXF1ZXN0cyA9IDA7XG4gIGxldCBkb3dubG9hZHMgPSAwO1xuICBnbG9iYWxUaGlzLmZldGNoID0gKGFzeW5jICgpID0+IHtcbiAgICByZXF1ZXN0cyArPSAxO1xuICAgIHJldHVybiBuZXcgUmVzcG9uc2UoXCJ1bmV4cGVjdGVkIGJ5dGVzXCIpO1xuICB9KSBhcyB0eXBlb2YgZmV0Y2g7XG4gIFVSTC5jcmVhdGVPYmplY3RVUkwgPSAoKSA9PiB7XG4gICAgZG93bmxvYWRzICs9IDE7XG4gICAgcmV0dXJuIFwiYmxvYjp1bmV4cGVjdGVkXCI7XG4gIH07XG4gIHRyeSB7XG4gICAgY29uc3QgY2xpZW50ID0gbmV3IENvd29ya2VyQ2xpZW50KFxuICAgICAgXCIvYmFja2VuZFwiLFxuICAgICAgYXN5bmMgKCkgPT4gXCJvd25lci1kb3dubG9hZC10b2tlblwiLFxuICAgICk7XG4gICAgYXdhaXQgYXNzZXJ0LnJlamVjdHMoXG4gICAgICBjbGllbnQuZG93bmxvYWRTb3VyY2VEb2N1bWVudCh7XG4gICAgICAgIGlkOiBcIjAwMDAwMDAwLTAwMDAtNDAwMC04MDAwLTAwMDAwMDAwMDAwMVwiLFxuICAgICAgICBmaWxlbmFtZTogXCJzb3VyY2UudHh0XCIsXG4gICAgICAgIGtpbmQ6IFwidHh0XCIsXG4gICAgICAgIHN0YXRlOiBcInVwbG9hZGVkXCIsXG4gICAgICAgIGJ5dGVfc2l6ZTogMCxcbiAgICAgICAgc2hhMjU2OiBjcmVhdGVIYXNoKFwic2hhMjU2XCIpLnVwZGF0ZShcIlwiKS5kaWdlc3QoXCJoZXhcIiksXG4gICAgICB9KSxcbiAgICAgIC9zaXplIGRvZXMgbm90IG1hdGNoLyxcbiAgICApO1xuICAgIGFzc2VydC5lcXVhbChyZXF1ZXN0cywgMSk7XG4gICAgYXNzZXJ0LmVxdWFsKGRvd25sb2FkcywgMCk7XG4gIH0gZmluYWxseSB7XG4gICAgZ2xvYmFsVGhpcy5mZXRjaCA9IG9yaWdpbmFsRmV0Y2g7XG4gICAgVVJMLmNyZWF0ZU9iamVjdFVSTCA9IG9yaWdpbmFsQ3JlYXRlO1xuICB9XG59KTtcblxudGVzdChcInJlc2VhcmNoIGxpbmtzIGNhbm5vdCBiZWNvbWUgc2NyaXB0LCBsb2NhbCwgY3JlZGVudGlhbC1iZWFyaW5nLCBvciBub25zdGFuZGFyZC1wb3J0IGxpbmtzXCIsICgpID0+IHtcbiAgYXNzZXJ0LmVxdWFsKFxuICAgIHNvdXJjZUxpbmsoXCJodHRwczovL2V4YW1wbGUub3JnL3Jlc2VhcmNoP3E9XHUwOUFDXHUwOUJFXHUwOTgyXHUwOUIyXHUwOUJFXCIpLFxuICAgIFwiaHR0cHM6Ly9leGFtcGxlLm9yZy9yZXNlYXJjaD9xPSVFMCVBNiVBQyVFMCVBNiVCRSVFMCVBNiU4MiVFMCVBNiVCMiVFMCVBNiVCRVwiLFxuICApO1xuICBmb3IgKGNvbnN0IHZhbHVlIG9mIFtcbiAgICB1bmRlZmluZWQsXG4gICAgXCJqYXZhc2NyaXB0OmFsZXJ0KDEpXCIsXG4gICAgXCJkYXRhOnRleHQvaHRtbCxiYWRcIixcbiAgICBcImZpbGU6Ly8vZXRjL3Bhc3N3ZFwiLFxuICAgIFwiaHR0cDovLzEyNy4wLjAuMS9cIixcbiAgICBcImh0dHA6Ly9bOjoxXS9cIixcbiAgICBcImh0dHA6Ly8yMTMwNzA2NDMzL1wiLFxuICAgIFwiaHR0cHM6Ly91c2VyOnNlY3JldEBleGFtcGxlLm9yZy9cIixcbiAgICBcImh0dHBzOi8vZXhhbXBsZS5vcmc6ODQ0My9cIixcbiAgICBcImh0dHBzOi8vbG9jYWxob3N0L1wiLFxuICAgIFwiaHR0cHM6Ly9hcGkuaW50ZXJuYWwvXCIsXG4gICAgXCJodHRwczovL2V4YW1wbGUub3JnXFxcXEBsb2NhbGhvc3QvXCIsXG4gICAgXCJodHRwczovL2V4YW1wbGUub3JnLyUwYWhlYWRlclwiLFxuICBdKSB7XG4gICAgYXNzZXJ0LmVxdWFsKHNvdXJjZUxpbmsodmFsdWUpLCB1bmRlZmluZWQpO1xuICB9XG59KTtcblxudGVzdChcIndvcmtzcGFjZSBiYXNlIGFjY2VwdHMgY29uZmlndXJlZCBlbmRwb2ludHMgYW5kIHJlamVjdHMgdG9rZW4tZXhwb3NpbmcgVVJMc1wiLCAoKSA9PiB7XG4gIGFzc2VydC5lcXVhbCh0cnVzdGVkQmFzZShcIi9iYWNrZW5kXCIpLCBcIi9iYWNrZW5kXCIpO1xuICBhc3NlcnQuZXF1YWwoXG4gICAgdHJ1c3RlZEJhc2UoXCJodHRwczovL2FwaS5leGFtcGxlLnRlc3QvXCIpLFxuICAgIFwiaHR0cHM6Ly9hcGkuZXhhbXBsZS50ZXN0XCIsXG4gICk7XG4gIGFzc2VydC5lcXVhbCh0cnVzdGVkQmFzZShcImh0dHA6Ly8xMjcuMC4wLjE6ODAwMFwiKSwgXCJodHRwOi8vMTI3LjAuMC4xOjgwMDBcIik7XG4gIGZvciAoY29uc3QgdmFsdWUgb2YgW1xuICAgIFwiLy9ldmlsLnRlc3RcIixcbiAgICBcImh0dHBzOi8vdXNlcjpwYXNzd29yZEBhcGkudGVzdFwiLFxuICAgIFwiaHR0cDovL3JlbW90ZS50ZXN0XCIsXG4gICAgXCJodHRwczovL2FwaS50ZXN0P3Rva2VuPXNlY3JldFwiLFxuICAgIFwiamF2YXNjcmlwdDphbGVydCgxKVwiLFxuICBdKSB7XG4gICAgYXNzZXJ0LnRocm93cygoKSA9PiB0cnVzdGVkQmFzZSh2YWx1ZSkpO1xuICB9XG59KTtcblxudGVzdChcIm93bmVkIEFQSSB1c2VzIGEgZnJlc2ggdG9rZW4sIGZvcmJpZHMgcmVkaXJlY3RzLCBhbmQgcHJlc2VydmVzIHRoZSBzdWJtaXNzaW9uIGtleVwiLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IG9yaWdpbmFsID0gZ2xvYmFsVGhpcy5mZXRjaDtcbiAgY29uc3Qgc2VlbjogUmVxdWVzdEluaXRbXSA9IFtdO1xuICBnbG9iYWxUaGlzLmZldGNoID0gKGFzeW5jIChfdXJsLCBvcHRpb25zKSA9PiB7XG4gICAgc2Vlbi5wdXNoKG9wdGlvbnMhKTtcbiAgICByZXR1cm4gbmV3IFJlc3BvbnNlKEpTT04uc3RyaW5naWZ5KHsgaWQ6IFwidGFza1wiIH0pLCB7XG4gICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgfSk7XG4gIH0pIGFzIHR5cGVvZiBmZXRjaDtcbiAgbGV0IHRva2VuID0gXCJ0ZXN0LXRva2VuLWFsaWNlXCI7XG4gIHRyeSB7XG4gICAgY29uc3QgY2xpZW50ID0gbmV3IENvd29ya2VyQ2xpZW50KFwiaHR0cHM6Ly9hcGkudGVzdFwiLCBhc3luYyAoKSA9PiB0b2tlbik7XG4gICAgY29uc3QgYm9keSA9IHtcbiAgICAgIGluc3RydWN0aW9uOiBcIkNyZWF0ZSBhIHJlcG9ydFwiLFxuICAgICAgbm90ZXM6IFwiTm90ZXNcIixcbiAgICAgIGRvY3VtZW50X2lkczogW10sXG4gICAgICBvdXRwdXRfbGFuZ3VhZ2U6IFwiYm5cIixcbiAgICB9O1xuICAgIGF3YWl0IGNsaWVudC5jcmVhdGUoYm9keSwgXCJzYW1lLXN1Ym1pc3Npb24ta2V5XCIpO1xuICAgIHRva2VuID0gXCJ0ZXN0LXJlZnJlc2hlZC10b2tlblwiO1xuICAgIGF3YWl0IGNsaWVudC5jcmVhdGUoYm9keSwgXCJzYW1lLXN1Ym1pc3Npb24ta2V5XCIpO1xuICAgIGFzc2VydC5lcXVhbChcbiAgICAgIG5ldyBIZWFkZXJzKHNlZW5bMF0uaGVhZGVycykuZ2V0KFwiQXV0aG9yaXphdGlvblwiKSxcbiAgICAgIFwiQmVhcmVyIHRlc3QtdG9rZW4tYWxpY2VcIixcbiAgICApO1xuICAgIGFzc2VydC5lcXVhbChcbiAgICAgIG5ldyBIZWFkZXJzKHNlZW5bMV0uaGVhZGVycykuZ2V0KFwiQXV0aG9yaXphdGlvblwiKSxcbiAgICAgIFwiQmVhcmVyIHRlc3QtcmVmcmVzaGVkLXRva2VuXCIsXG4gICAgKTtcbiAgICBhc3NlcnQuZXF1YWwoXG4gICAgICBuZXcgSGVhZGVycyhzZWVuWzFdLmhlYWRlcnMpLmdldChcIklkZW1wb3RlbmN5LUtleVwiKSxcbiAgICAgIFwic2FtZS1zdWJtaXNzaW9uLWtleVwiLFxuICAgICk7XG4gICAgYXNzZXJ0LmVxdWFsKHNlZW5bMF0ucmVkaXJlY3QsIFwiZXJyb3JcIik7XG4gICAgYXNzZXJ0LmVxdWFsKHNlZW5bMF0uY3JlZGVudGlhbHMsIFwib21pdFwiKTtcbiAgfSBmaW5hbGx5IHtcbiAgICBnbG9iYWxUaGlzLmZldGNoID0gb3JpZ2luYWw7XG4gIH1cbn0pO1xuXG50ZXN0KFwiY29udmVyc2F0aW9uIHJlbmFtZSB1c2VzIGFuIGF1dGhlbnRpY2F0ZWQgUEFUQ0ggYW5kIHRoZSBleGFjdCBvcHRpbWlzdGljIHJldmlzaW9uXCIsIGFzeW5jICgpID0+IHtcbiAgY29uc3Qgb3JpZ2luYWwgPSBnbG9iYWxUaGlzLmZldGNoO1xuICBjb25zdCBzZWVuOiB7IHVybDogc3RyaW5nOyBvcHRpb25zPzogUmVxdWVzdEluaXQgfVtdID0gW107XG4gIGNvbnN0IGlkID0gXCJhYWFhYWFhYS1hYWFhLTRhYWEtOGFhYS1hYWFhYWFhYWFhYWFcIjtcbiAgZ2xvYmFsVGhpcy5mZXRjaCA9IChhc3luYyAodXJsLCBvcHRpb25zKSA9PiB7XG4gICAgc2Vlbi5wdXNoKHsgdXJsOiBTdHJpbmcodXJsKSwgb3B0aW9ucyB9KTtcbiAgICByZXR1cm4gbmV3IFJlc3BvbnNlKFxuICAgICAgSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICBpZCxcbiAgICAgICAgdGl0bGU6IFwiUmVuYW1lZFwiLFxuICAgICAgICBtZXNzYWdlX3NlcXVlbmNlOiAzLFxuICAgICAgICBjcmVhdGVkX2F0OiBcIjIwMjYtMTEtMDRUMDA6MDA6MDBaXCIsXG4gICAgICAgIHVwZGF0ZWRfYXQ6IFwiMjAyNi0xMS0wNFQwMDowMTowMFpcIixcbiAgICAgIH0pLFxuICAgICAgeyBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0gfSxcbiAgICApO1xuICB9KSBhcyB0eXBlb2YgZmV0Y2g7XG4gIHRyeSB7XG4gICAgY29uc3QgY2xpZW50ID0gbmV3IENvd29ya2VyQ2xpZW50KFxuICAgICAgXCIvYmFja2VuZFwiLFxuICAgICAgYXN5bmMgKCkgPT4gXCJyZW5hbWUtb3duZXItdG9rZW5cIixcbiAgICApO1xuICAgIGNvbnN0IHVwZGF0ZWQgPSBhd2FpdCBjbGllbnQucmVuYW1lQ29udmVyc2F0aW9uKFxuICAgICAgaWQsXG4gICAgICBcIlJlbmFtZWRcIixcbiAgICAgIFwiMjAyNi0xMS0wNFQwMDowMDowMFpcIixcbiAgICApO1xuICAgIGFzc2VydC5lcXVhbCh1cGRhdGVkLnRpdGxlLCBcIlJlbmFtZWRcIik7XG4gICAgYXNzZXJ0LmVxdWFsKHNlZW4ubGVuZ3RoLCAxKTtcbiAgICBhc3NlcnQuZXF1YWwoc2VlblswXS51cmwsIGAvYmFja2VuZC9hcGkvdjEvY29udmVyc2F0aW9ucy8ke2lkfWApO1xuICAgIGFzc2VydC5lcXVhbChzZWVuWzBdLm9wdGlvbnM/Lm1ldGhvZCwgXCJQQVRDSFwiKTtcbiAgICBhc3NlcnQuZGVlcEVxdWFsKEpTT04ucGFyc2UoU3RyaW5nKHNlZW5bMF0ub3B0aW9ucz8uYm9keSkpLCB7XG4gICAgICB0aXRsZTogXCJSZW5hbWVkXCIsXG4gICAgICBleHBlY3RlZF91cGRhdGVkX2F0OiBcIjIwMjYtMTEtMDRUMDA6MDA6MDBaXCIsXG4gICAgfSk7XG4gICAgYXNzZXJ0LmVxdWFsKFxuICAgICAgbmV3IEhlYWRlcnMoc2VlblswXS5vcHRpb25zPy5oZWFkZXJzKS5nZXQoXCJBdXRob3JpemF0aW9uXCIpLFxuICAgICAgXCJCZWFyZXIgcmVuYW1lLW93bmVyLXRva2VuXCIsXG4gICAgKTtcbiAgICBhc3NlcnQuZXF1YWwoc2VlblswXS5vcHRpb25zPy5jcmVkZW50aWFscywgXCJvbWl0XCIpO1xuICAgIGFzc2VydC5lcXVhbChzZWVuWzBdLm9wdGlvbnM/LnJlZGlyZWN0LCBcImVycm9yXCIpO1xuICAgIGFzc2VydC50aHJvd3MoKCkgPT5cbiAgICAgIGNsaWVudC5yZW5hbWVDb252ZXJzYXRpb24oXCIuLi9hbm90aGVyLW93bmVyXCIsIFwiRm9yZWlnblwiLCBcInJldmlzaW9uXCIpLFxuICAgICk7XG4gICAgYXNzZXJ0LmVxdWFsKHNlZW4ubGVuZ3RoLCAxKTtcbiAgfSBmaW5hbGx5IHtcbiAgICBnbG9iYWxUaGlzLmZldGNoID0gb3JpZ2luYWw7XG4gIH1cbn0pO1xuXG50ZXN0KFwic2lnbmVkLW91dCByZXF1ZXN0cyBuZXZlciByZWFjaCB0aGUgbmV0d29ya1wiLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IG9yaWdpbmFsID0gZ2xvYmFsVGhpcy5mZXRjaDtcbiAgZ2xvYmFsVGhpcy5mZXRjaCA9IChhc3luYyAoKSA9PiB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFwibXVzdCBub3QgcmVhY2ggZmV0Y2hcIik7XG4gIH0pIGFzIHR5cGVvZiBmZXRjaDtcbiAgdHJ5IHtcbiAgICBhd2FpdCBhc3NlcnQucmVqZWN0cyhcbiAgICAgIG5ldyBDb3dvcmtlckNsaWVudChcIi9iYWNrZW5kXCIsIGFzeW5jICgpID0+IG51bGwpLm1lKCksXG4gICAgICAoZXJyb3IpID0+IGVycm9yIGluc3RhbmNlb2YgV29ya3NwYWNlRXJyb3IgJiYgZXJyb3Iuc3RhdHVzID09PSA0MDEsXG4gICAgKTtcbiAgfSBmaW5hbGx5IHtcbiAgICBnbG9iYWxUaGlzLmZldGNoID0gb3JpZ2luYWw7XG4gIH1cbn0pO1xuXG50ZXN0KFwicmVzdW1hYmxlIHByb2dyZXNzIHBhcnNlcyBVbmljb2RlIHNhZmVseSBhbmQgcmVqZWN0cyBpbnZhbGlkIGV2ZW50c1wiLCAoKSA9PiB7XG4gIGFzc2VydC5lcXVhbChwYXJzZVByb2dyZXNzKFwiOiBrZWVwYWxpdmVcIiksIG51bGwpO1xuICBhc3NlcnQuZGVlcEVxdWFsKFxuICAgIHBhcnNlUHJvZ3Jlc3MoXG4gICAgICAnaWQ6IDNcXG5ldmVudDogcHJvZ3Jlc3NcXG5kYXRhOiB7XCJzZXF1ZW5jZVwiOjMsXCJzdGF0ZVwiOlwicnVubmluZ1wiLFwicGhhc2VcIjpcImRyYWZ0XCIsXCJtZXNzYWdlXCI6XCJcdTA5QUNcdTA5QkVcdTA5ODJcdTA5QjJcdTA5QkVcIn0nLFxuICAgICksXG4gICAgeyBzZXF1ZW5jZTogMywgc3RhdGU6IFwicnVubmluZ1wiLCBwaGFzZTogXCJkcmFmdFwiLCBtZXNzYWdlOiBcIlx1MDlBQ1x1MDlCRVx1MDk4Mlx1MDlCMlx1MDlCRVwiIH0sXG4gICk7XG4gIGFzc2VydC50aHJvd3MoKCkgPT5cbiAgICBwYXJzZVByb2dyZXNzKFxuICAgICAgJ2RhdGE6IHtcInNlcXVlbmNlXCI6MSxcInN0YXRlXCI6XCJzZW50XCIsXCJwaGFzZVwiOlwiZG9uZVwiLFwibWVzc2FnZVwiOlwiU2VudFwifScsXG4gICAgKSxcbiAgKTtcbn0pO1xuXG50ZXN0KFwid2F0Y2ggZmFsbHMgYmFjayB0byBzbmFwc2hvdHMgYWZ0ZXIgYW4gU1NFIGZhaWx1cmUgYW5kIHN0b3BzIGF0IGNvbXBsZXRpb25cIiwgYXN5bmMgKCkgPT4ge1xuICBjb25zdCBjbGllbnQgPSBuZXcgQ293b3JrZXJDbGllbnQoXCIvYmFja2VuZFwiLCBhc3luYyAoKSA9PiBcInRlc3QtdG9rZW5cIik7XG4gIGNvbnN0IGNvbnRyb2xsZXIgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IG9yaWdpbmFsID0gZ2xvYmFsVGhpcy5mZXRjaDtcbiAgbGV0IHBvbGxzID0gMDtcbiAgY29uc3Qgc3RhdGVzOiBzdHJpbmdbXSA9IFtdO1xuICBnbG9iYWxUaGlzLmZldGNoID0gKGFzeW5jICh1cmwpID0+IHtcbiAgICBpZiAoU3RyaW5nKHVybCkuaW5jbHVkZXMoXCJldmVudHM/XCIpKVxuICAgICAgcmV0dXJuIG5ldyBSZXNwb25zZShcInVuc3VwcG9ydGVkXCIsIHsgc3RhdHVzOiA1MDIgfSk7XG4gICAgcG9sbHMrKztcbiAgICByZXR1cm4gbmV3IFJlc3BvbnNlKFxuICAgICAgSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICBpZDogXCJhXCIucmVwZWF0KDM2KSxcbiAgICAgICAgc3RhdGU6IHBvbGxzID09PSAxID8gXCJydW5uaW5nXCIgOiBcImNvbXBsZXRlZFwiLFxuICAgICAgICBldmVudF9zZXF1ZW5jZTogcG9sbHMsXG4gICAgICB9KSxcbiAgICAgIHsgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9IH0sXG4gICAgKTtcbiAgfSkgYXMgdHlwZW9mIGZldGNoO1xuICB0cnkge1xuICAgIGF3YWl0IGNsaWVudC53YXRjaChcbiAgICAgIFwiYVwiLnJlcGVhdCgzNiksXG4gICAgICBjb250cm9sbGVyLnNpZ25hbCxcbiAgICAgICh0YXNrKSA9PiBzdGF0ZXMucHVzaCh0YXNrLnN0YXRlKSxcbiAgICAgICgpID0+IHVuZGVmaW5lZCxcbiAgICAgICgpID0+IHVuZGVmaW5lZCxcbiAgICApO1xuICAgIGFzc2VydC5kZWVwRXF1YWwoc3RhdGVzLCBbXCJydW5uaW5nXCIsIFwiY29tcGxldGVkXCJdKTtcbiAgfSBmaW5hbGx5IHtcbiAgICBnbG9iYWxUaGlzLmZldGNoID0gb3JpZ2luYWw7XG4gICAgY29udHJvbGxlci5hYm9ydCgpO1xuICB9XG59KTtcblxudGVzdChcImFib3J0aW5nIGFuIGV2ZW50IHN0cmVhbSBzdG9wcyB1cGRhdGVzIGFuZCBjbG9zZXMgdGhlIHBlbmRpbmcgcmVhZFwiLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IG9yaWdpbmFsID0gZ2xvYmFsVGhpcy5mZXRjaDtcbiAgY29uc3QgY29udHJvbGxlciA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgbGV0IGNhbmNlbGxlZCA9IGZhbHNlO1xuICBsZXQgc25hcHNob3RDb3VudCA9IDA7XG4gIGdsb2JhbFRoaXMuZmV0Y2ggPSAoYXN5bmMgKHVybCwgb3B0aW9ucykgPT4ge1xuICAgIGlmICghU3RyaW5nKHVybCkuaW5jbHVkZXMoXCJldmVudHM/XCIpKVxuICAgICAgcmV0dXJuIG5ldyBSZXNwb25zZShcbiAgICAgICAgSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgIGlkOiBcImJcIi5yZXBlYXQoMzYpLFxuICAgICAgICAgIHN0YXRlOiBcInJ1bm5pbmdcIixcbiAgICAgICAgICBldmVudF9zZXF1ZW5jZTogMSxcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgIHJldHVybiBuZXcgUmVzcG9uc2UoXG4gICAgICBuZXcgUmVhZGFibGVTdHJlYW0oe1xuICAgICAgICBzdGFydChzdHJlYW0pIHtcbiAgICAgICAgICBvcHRpb25zPy5zaWduYWw/LmFkZEV2ZW50TGlzdGVuZXIoXCJhYm9ydFwiLCAoKSA9PiB7XG4gICAgICAgICAgICBjYW5jZWxsZWQgPSB0cnVlO1xuICAgICAgICAgICAgc3RyZWFtLmVycm9yKG5ldyBET01FeGNlcHRpb24oXCJBYm9ydGVkXCIsIFwiQWJvcnRFcnJvclwiKSk7XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgc2V0VGltZW91dCgoKSA9PiBjb250cm9sbGVyLmFib3J0KCksIDUpO1xuICAgICAgICB9LFxuICAgICAgfSksXG4gICAgICB7IGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJ0ZXh0L2V2ZW50LXN0cmVhbVwiIH0gfSxcbiAgICApO1xuICB9KSBhcyB0eXBlb2YgZmV0Y2g7XG4gIHRyeSB7XG4gICAgYXdhaXQgbmV3IENvd29ya2VyQ2xpZW50KFwiL2JhY2tlbmRcIiwgYXN5bmMgKCkgPT4gXCJ0ZXN0LXRva2VuXCIpLndhdGNoKFxuICAgICAgXCJiXCIucmVwZWF0KDM2KSxcbiAgICAgIGNvbnRyb2xsZXIuc2lnbmFsLFxuICAgICAgKCkgPT4ge1xuICAgICAgICBzbmFwc2hvdENvdW50Kys7XG4gICAgICB9LFxuICAgICAgKCkgPT4gYXNzZXJ0LmZhaWwoXCJtdXN0IG5vdCB1cGRhdGUgYWZ0ZXIgYWJvcnRcIiksXG4gICAgICAoKSA9PiB1bmRlZmluZWQsXG4gICAgKTtcbiAgICBhc3NlcnQuZXF1YWwoY2FuY2VsbGVkLCB0cnVlKTtcbiAgICBhc3NlcnQuZXF1YWwoc25hcHNob3RDb3VudCwgMSk7XG4gIH0gZmluYWxseSB7XG4gICAgZ2xvYmFsVGhpcy5mZXRjaCA9IG9yaWdpbmFsO1xuICB9XG59KTtcblxudGVzdChcImJyb3dzZXIgd29ya3NwYWNlIGNsaWVudCBrZWVwcyBjb21tYW5kcyBvd25lci1hdXRoZW50aWNhdGVkIGFuZCBib3VuZGVkIHRvIEFQSSByb3V0ZXNcIiwgYXN5bmMgKCkgPT4ge1xuICBjb25zdCBvcmlnaW5hbCA9IGdsb2JhbFRoaXMuZmV0Y2g7XG4gIGNvbnN0IHNlZW46IHsgdXJsOiBzdHJpbmc7IG9wdGlvbnM/OiBSZXF1ZXN0SW5pdCB9W10gPSBbXTtcbiAgZ2xvYmFsVGhpcy5mZXRjaCA9IChhc3luYyAodXJsLCBvcHRpb25zKSA9PiB7XG4gICAgc2Vlbi5wdXNoKHsgdXJsOiBTdHJpbmcodXJsKSwgb3B0aW9ucyB9KTtcbiAgICBpZiAoU3RyaW5nKHVybCkuZW5kc1dpdGgoXCIvY29tbWFuZHNcIikpXG4gICAgICByZXR1cm4gbmV3IFJlc3BvbnNlKEpTT04uc3RyaW5naWZ5KHsgY29tbWFuZHM6IFtdIH0pLCB7XG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgIH0pO1xuICAgIHJldHVybiBuZXcgUmVzcG9uc2UoXG4gICAgICBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgIGlkOlxuICAgICAgICAgIFwiYVwiLnJlcGVhdCg4KSArXG4gICAgICAgICAgXCItXCIgK1xuICAgICAgICAgIFwiYVwiLnJlcGVhdCg0KSArXG4gICAgICAgICAgXCItXCIgK1xuICAgICAgICAgIFwiYVwiLnJlcGVhdCg0KSArXG4gICAgICAgICAgXCItXCIgK1xuICAgICAgICAgIFwiYVwiLnJlcGVhdCg0KSArXG4gICAgICAgICAgXCItXCIgK1xuICAgICAgICAgIFwiYVwiLnJlcGVhdCgxMiksXG4gICAgICAgIHN0YXRlOiBcInByZXBhcmVkXCIsXG4gICAgICB9KSxcbiAgICAgIHsgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9IH0sXG4gICAgKTtcbiAgfSkgYXMgdHlwZW9mIGZldGNoO1xuICB0cnkge1xuICAgIGNvbnN0IGNsaWVudCA9IG5ldyBDb3dvcmtlckNsaWVudChcbiAgICAgIFwiaHR0cHM6Ly9hcGkudGVzdFwiLFxuICAgICAgYXN5bmMgKCkgPT4gXCJicm93c2VyLXRva2VuXCIsXG4gICAgKTtcbiAgICBjb25zdCBpZCA9IFwiYWFhYWFhYWEtYWFhYS1hYWFhLWFhYWEtYWFhYWFhYWFhYWFhXCI7XG4gICAgYXdhaXQgY2xpZW50LmNyZWF0ZUJyb3dzZXJTZXNzaW9uKFxuICAgICAgXCJyZXNlYXJjaFwiLFxuICAgICAgXCJodHRwczovL2V4YW1wbGUuY29tL1wiLFxuICAgICAgXCJicm93c2VyLXNlc3Npb24ta2V5XCIsXG4gICAgKTtcbiAgICBhd2FpdCBjbGllbnQuYnJvd3NlckNvbW1hbmRzKGlkKTtcbiAgICBhd2FpdCBjbGllbnQubmF2aWdhdGVCcm93c2VyKGlkLCBcImh0dHBzOi8vZXhhbXBsZS5jb20vcmVzdWx0c1wiKTtcbiAgICBhd2FpdCBjbGllbnQucmVxdWVzdEJyb3dzZXJUYWtlb3ZlcihpZCwgXCJsb2dpblwiKTtcbiAgICBhd2FpdCBjbGllbnQucmVxdWVzdEJyb3dzZXJUYWtlb3ZlckZyYW1lKGlkKTtcbiAgICBhd2FpdCBjbGllbnQuaW50ZXJhY3RCcm93c2VyVGFrZW92ZXIoaWQsIHtcbiAgICAgIGZyYW1lX3ZlcnNpb246IDEsXG4gICAgICBraW5kOiBcImNsaWNrXCIsXG4gICAgICB4OiAwLjI1LFxuICAgICAgeTogMC41LFxuICAgIH0pO1xuICAgIGF3YWl0IGNsaWVudC5wcmVwYXJlQnJvd3NlclRha2VvdmVySW5wdXQoaWQsIHtcbiAgICAgIGJ5OiBcImxhYmVsXCIsXG4gICAgICBmaWVsZDogXCJQYXNzd29yZFwiLFxuICAgICAgdmFsdWU6IFwibm90LWxvZ2dlZFwiLFxuICAgICAgc3VibWl0OiB0cnVlLFxuICAgIH0pO1xuXG4gICAgYXNzZXJ0LmVxdWFsKHNlZW5bMF0udXJsLCBcImh0dHBzOi8vYXBpLnRlc3QvYXBpL3YxL2Jyb3dzZXItc2Vzc2lvbnNcIik7XG4gICAgYXNzZXJ0LmVxdWFsKFxuICAgICAgbmV3IEhlYWRlcnMoc2VlblswXS5vcHRpb25zPy5oZWFkZXJzKS5nZXQoXCJJZGVtcG90ZW5jeS1LZXlcIiksXG4gICAgICBcImJyb3dzZXItc2Vzc2lvbi1rZXlcIixcbiAgICApO1xuICAgIGFzc2VydC5lcXVhbChcbiAgICAgIHNlZW5bMV0udXJsLFxuICAgICAgXCJodHRwczovL2FwaS50ZXN0L2FwaS92MS9icm93c2VyLXNlc3Npb25zL1wiICsgaWQgKyBcIi9jb21tYW5kc1wiLFxuICAgICk7XG4gICAgYXNzZXJ0LmVxdWFsKFxuICAgICAgc2VlblsyXS51cmwsXG4gICAgICBcImh0dHBzOi8vYXBpLnRlc3QvYXBpL3YxL2Jyb3dzZXItc2Vzc2lvbnMvXCIgKyBpZCArIFwiL25hdmlnYXRlXCIsXG4gICAgKTtcbiAgICBhc3NlcnQuZXF1YWwoXG4gICAgICBzZWVuWzNdLnVybCxcbiAgICAgIFwiaHR0cHM6Ly9hcGkudGVzdC9hcGkvdjEvYnJvd3Nlci1zZXNzaW9ucy9cIiArIGlkICsgXCIvdGFrZW92ZXJcIixcbiAgICApO1xuICAgIGFzc2VydC5lcXVhbChcbiAgICAgIHNlZW5bNF0udXJsLFxuICAgICAgXCJodHRwczovL2FwaS50ZXN0L2FwaS92MS9icm93c2VyLXNlc3Npb25zL1wiICsgaWQgKyBcIi90YWtlb3Zlci1mcmFtZVwiLFxuICAgICk7XG4gICAgYXNzZXJ0LmVxdWFsKFxuICAgICAgc2Vlbls1XS51cmwsXG4gICAgICBcImh0dHBzOi8vYXBpLnRlc3QvYXBpL3YxL2Jyb3dzZXItc2Vzc2lvbnMvXCIgK1xuICAgICAgICBpZCArXG4gICAgICAgIFwiL3Rha2VvdmVyLWludGVyYWN0aW9uXCIsXG4gICAgKTtcbiAgICBhc3NlcnQuZGVlcEVxdWFsKEpTT04ucGFyc2UoU3RyaW5nKHNlZW5bNV0ub3B0aW9ucz8uYm9keSkpLCB7XG4gICAgICBmcmFtZV92ZXJzaW9uOiAxLFxuICAgICAga2luZDogXCJjbGlja1wiLFxuICAgICAgeDogMC4yNSxcbiAgICAgIHk6IDAuNSxcbiAgICB9KTtcbiAgICBhc3NlcnQuZXF1YWwoXG4gICAgICBzZWVuWzZdLnVybCxcbiAgICAgIFwiaHR0cHM6Ly9hcGkudGVzdC9hcGkvdjEvYnJvd3Nlci1zZXNzaW9ucy9cIiArIGlkICsgXCIvdGFrZW92ZXItaW5wdXRcIixcbiAgICApO1xuICAgIGFzc2VydC5kZWVwRXF1YWwoSlNPTi5wYXJzZShTdHJpbmcoc2Vlbls2XS5vcHRpb25zPy5ib2R5KSksIHtcbiAgICAgIGJ5OiBcImxhYmVsXCIsXG4gICAgICBmaWVsZDogXCJQYXNzd29yZFwiLFxuICAgICAgdmFsdWU6IFwibm90LWxvZ2dlZFwiLFxuICAgICAgc3VibWl0OiB0cnVlLFxuICAgIH0pO1xuICAgIGZvciAoY29uc3QgcmVxdWVzdCBvZiBzZWVuKSB7XG4gICAgICBhc3NlcnQuZXF1YWwoXG4gICAgICAgIG5ldyBIZWFkZXJzKHJlcXVlc3Qub3B0aW9ucz8uaGVhZGVycykuZ2V0KFwiQXV0aG9yaXphdGlvblwiKSxcbiAgICAgICAgXCJCZWFyZXIgYnJvd3Nlci10b2tlblwiLFxuICAgICAgKTtcbiAgICAgIGFzc2VydC5lcXVhbChyZXF1ZXN0Lm9wdGlvbnM/LmNyZWRlbnRpYWxzLCBcIm9taXRcIik7XG4gICAgICBhc3NlcnQuZXF1YWwocmVxdWVzdC5vcHRpb25zPy5yZWRpcmVjdCwgXCJlcnJvclwiKTtcbiAgICB9XG4gIH0gZmluYWxseSB7XG4gICAgZ2xvYmFsVGhpcy5mZXRjaCA9IG9yaWdpbmFsO1xuICB9XG59KTtcblxudGVzdChcIkNXLTEwIGNvZGUgcmV2aWV3IGNsaWVudCB1c2VzIG93bmVyLWF1dGhlbnRpY2F0ZWQgZXhhY3QgaWRlbnRpdHkgd2l0aG91dCBleGVjdXRpb24gcm91dGVcIiwgYXN5bmMgKCkgPT4ge1xuICBjb25zdCBvcmlnaW5hbCA9IGdsb2JhbFRoaXMuZmV0Y2g7XG4gIGNvbnN0IHNlZW46IHsgdXJsOiBzdHJpbmc7IG9wdGlvbnM/OiBSZXF1ZXN0SW5pdCB9W10gPSBbXTtcbiAgY29uc3QgcnVuID0gXCIwMDAwMDAwMS0wMDAwLTQwMDAtODAwMC0wMDAwMDAwMDAwMDBcIjtcbiAgY29uc3QgcHJvcG9zYWwgPSBcIjAwMDAwMDAyLTAwMDAtNDAwMC04MDAwLTAwMDAwMDAwMDAwMFwiO1xuICBjb25zdCBkaWdlc3QgPSBcImFcIi5yZXBlYXQoNjQpO1xuICBnbG9iYWxUaGlzLmZldGNoID0gKGFzeW5jICh1cmwsIG9wdGlvbnMpID0+IHtcbiAgICBzZWVuLnB1c2goeyB1cmw6IFN0cmluZyh1cmwpLCBvcHRpb25zIH0pO1xuICAgIHJldHVybiBuZXcgUmVzcG9uc2UoXG4gICAgICBKU09OLnN0cmluZ2lmeSh7IHByb3Bvc2FsczogW10sIGV4ZWN1dGlvbl9hdXRob3JpemVkOiBmYWxzZSB9KSxcbiAgICAgIHtcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgfSxcbiAgICApO1xuICB9KSBhcyB0eXBlb2YgZmV0Y2g7XG4gIHRyeSB7XG4gICAgY29uc3QgY2xpZW50ID0gbmV3IENvd29ya2VyQ2xpZW50KFxuICAgICAgXCIvYmFja2VuZFwiLFxuICAgICAgYXN5bmMgKCkgPT4gXCJjb2RlLXJldmlldy1iZWFyZXJcIixcbiAgICApO1xuICAgIGF3YWl0IGNsaWVudC5yZXZpZXdhYmxlQ29kZVByb3Bvc2FscyhydW4pO1xuICAgIGF3YWl0IGNsaWVudC5jb2RlUHJvcG9zYWwocnVuLCBwcm9wb3NhbCk7XG4gICAgYXdhaXQgY2xpZW50LnJldmlld0NvZGVQcm9wb3NhbChcbiAgICAgIHJ1bixcbiAgICAgIHByb3Bvc2FsLFxuICAgICAgZGlnZXN0LFxuICAgICAgXCJhcHByb3ZlXCIsXG4gICAgICBcIjIwMjYtMTAtMTZUMDU6MDA6MDBaXCIsXG4gICAgKTtcbiAgICBhd2FpdCBjbGllbnQucmV2b2tlQ29kZVByb3Bvc2FsKHJ1biwgcHJvcG9zYWwsIGRpZ2VzdCk7XG4gICAgYXNzZXJ0LmVxdWFsKHNlZW4ubGVuZ3RoLCA0KTtcbiAgICBhc3NlcnQuZXF1YWwoXG4gICAgICBzZWVuWzBdLnVybCxcbiAgICAgIGAvYmFja2VuZC9hcGkvdjEvYWdlbnQtcnVucy8ke3J1bn0vY29kZS1wcm9wb3NhbHNgLFxuICAgICk7XG4gICAgYXNzZXJ0LmVxdWFsKHNlZW5bMF0ub3B0aW9ucz8ubWV0aG9kID8/IFwiR0VUXCIsIFwiR0VUXCIpO1xuICAgIGFzc2VydC5lcXVhbChcbiAgICAgIHNlZW5bMV0udXJsLFxuICAgICAgYC9iYWNrZW5kL2FwaS92MS9hZ2VudC1ydW5zLyR7cnVufS9jb2RlLXByb3Bvc2Fscy8ke3Byb3Bvc2FsfWAsXG4gICAgKTtcbiAgICBhc3NlcnQuZXF1YWwoXG4gICAgICBzZWVuWzJdLnVybCxcbiAgICAgIGAvYmFja2VuZC9hcGkvdjEvYWdlbnQtcnVucy8ke3J1bn0vY29kZS1wcm9wb3NhbHMvJHtwcm9wb3NhbH0vcmV2aWV3YCxcbiAgICApO1xuICAgIGFzc2VydC5kZWVwRXF1YWwoSlNPTi5wYXJzZShTdHJpbmcoc2VlblsyXS5vcHRpb25zPy5ib2R5KSksIHtcbiAgICAgIHJldmlld19zaGEyNTY6IGRpZ2VzdCxcbiAgICAgIGRlY2lzaW9uOiBcImFwcHJvdmVcIixcbiAgICAgIGV4cGlyZXNfYXQ6IFwiMjAyNi0xMC0xNlQwNTowMDowMFpcIixcbiAgICB9KTtcbiAgICBhc3NlcnQuZXF1YWwoXG4gICAgICBzZWVuWzNdLnVybCxcbiAgICAgIGAvYmFja2VuZC9hcGkvdjEvYWdlbnQtcnVucy8ke3J1bn0vY29kZS1wcm9wb3NhbHMvJHtwcm9wb3NhbH0vcmV2b2tlYCxcbiAgICApO1xuICAgIGFzc2VydC5kZWVwRXF1YWwoSlNPTi5wYXJzZShTdHJpbmcoc2VlblszXS5vcHRpb25zPy5ib2R5KSksIHtcbiAgICAgIHJldmlld19zaGEyNTY6IGRpZ2VzdCxcbiAgICB9KTtcbiAgICBhc3NlcnQub2soXG4gICAgICBzZWVuLmV2ZXJ5KFxuICAgICAgICAoaXRlbSkgPT5cbiAgICAgICAgICBuZXcgSGVhZGVycyhpdGVtLm9wdGlvbnM/LmhlYWRlcnMpLmdldChcIkF1dGhvcml6YXRpb25cIikgPT09XG4gICAgICAgICAgXCJCZWFyZXIgY29kZS1yZXZpZXctYmVhcmVyXCIsXG4gICAgICApLFxuICAgICk7XG4gICAgYXNzZXJ0Lm9rKHNlZW4uZXZlcnkoKGl0ZW0pID0+IGl0ZW0ub3B0aW9ucz8uY3JlZGVudGlhbHMgPT09IFwib21pdFwiKSk7XG4gICAgYXNzZXJ0Lm9rKHNlZW4uZXZlcnkoKGl0ZW0pID0+ICFpdGVtLnVybC5pbmNsdWRlcyhcIi9leGVjdXRpb25zXCIpKSk7XG4gICAgYXNzZXJ0LnRocm93cygoKSA9PiBjbGllbnQuY29kZVByb3Bvc2FsKHJ1biwgXCIuLi9vdGhlci1vd25lclwiKSk7XG4gICAgYXNzZXJ0LmVxdWFsKHNlZW4ubGVuZ3RoLCA0KTtcbiAgfSBmaW5hbGx5IHtcbiAgICBnbG9iYWxUaGlzLmZldGNoID0gb3JpZ2luYWw7XG4gIH1cbn0pO1xudGVzdChcIkNXLTEwIG1vZGVsIHNvdXJjZSBkcmFmdHMgYXJlIGV4cGxpY2l0IG93bmVyIHJlcXVlc3RzLCBub3Qgc2FuZGJveCBkaXNwYXRjaFwiLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IG9yaWdpbmFsID0gZ2xvYmFsVGhpcy5mZXRjaDtcbiAgY29uc3Qgc2VlbjogeyB1cmw6IHN0cmluZzsgb3B0aW9ucz86IFJlcXVlc3RJbml0IH1bXSA9IFtdO1xuICBjb25zdCBydW5JZCA9IFwiMDAwMDAwMDEtMDAwMC00MDAwLTgwMDAtMDAwMDAwMDAwMDAwXCI7XG4gIGdsb2JhbFRoaXMuZmV0Y2ggPSAoYXN5bmMgKHVybCwgb3B0aW9ucykgPT4ge1xuICAgIHNlZW4ucHVzaCh7IHVybDogU3RyaW5nKHVybCksIG9wdGlvbnMgfSk7XG4gICAgcmV0dXJuIG5ldyBSZXNwb25zZShcbiAgICAgIEpTT04uc3RyaW5naWZ5KHsgaWQ6IFwic2F2ZWQtZHJhZnRcIiwgY29kZV9leGVjdXRlZDogZmFsc2UgfSksXG4gICAgICB7XG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSkgYXMgdHlwZW9mIGZldGNoO1xuICB0cnkge1xuICAgIGNvbnN0IGNsaWVudCA9IG5ldyBDb3dvcmtlckNsaWVudChcIi9iYWNrZW5kXCIsIGFzeW5jICgpID0+IFwib3duZXItdG9rZW5cIik7XG4gICAgY29uc3QgZHJhZnQgPSBhd2FpdCBjbGllbnQuZ2VuZXJhdGVNb2RlbENvZGVQcm9wb3NhbChcbiAgICAgIHJ1bklkLFxuICAgICAgXCJtb2RlbC1yZXZpZXcta2V5LTAxXCIsXG4gICAgKTtcbiAgICBhc3NlcnQuZXF1YWwoZHJhZnQuY29kZV9leGVjdXRlZCwgZmFsc2UpO1xuICAgIGFzc2VydC5lcXVhbChzZWVuLmxlbmd0aCwgMSk7XG4gICAgYXNzZXJ0LmVxdWFsKFxuICAgICAgc2VlblswXS51cmwsXG4gICAgICBgL2JhY2tlbmQvYXBpL3YxL2FnZW50LXJ1bnMvJHtydW5JZH0vY29kZS1wcm9wb3NhbHMvZ2VuZXJhdGVgLFxuICAgICk7XG4gICAgYXNzZXJ0LmVxdWFsKHNlZW5bMF0ub3B0aW9ucz8ubWV0aG9kLCBcIlBPU1RcIik7XG4gICAgYXNzZXJ0LmVxdWFsKFxuICAgICAgbmV3IEhlYWRlcnMoc2VlblswXS5vcHRpb25zPy5oZWFkZXJzKS5nZXQoXCJBdXRob3JpemF0aW9uXCIpLFxuICAgICAgXCJCZWFyZXIgb3duZXItdG9rZW5cIixcbiAgICApO1xuICAgIGFzc2VydC5lcXVhbChcbiAgICAgIG5ldyBIZWFkZXJzKHNlZW5bMF0ub3B0aW9ucz8uaGVhZGVycykuZ2V0KFwiSWRlbXBvdGVuY3ktS2V5XCIpLFxuICAgICAgXCJtb2RlbC1yZXZpZXcta2V5LTAxXCIsXG4gICAgKTtcbiAgICBhc3NlcnQuZXF1YWwoc2VlblswXS5vcHRpb25zPy5jcmVkZW50aWFscywgXCJvbWl0XCIpO1xuICAgIGFzc2VydC5vayghc2VlblswXS51cmwuaW5jbHVkZXMoXCIvZGlzcGF0Y2hcIikpO1xuICAgIGFzc2VydC5vayghc2VlblswXS51cmwuaW5jbHVkZXMoXCIvc2FuZGJveFwiKSk7XG4gICAgYXNzZXJ0LmVxdWFsKHNlZW5bMF0ub3B0aW9ucz8uYm9keSwgdW5kZWZpbmVkKTtcbiAgICBhd2FpdCBhc3NlcnQucmVqZWN0cyhcbiAgICAgIGNsaWVudC5nZW5lcmF0ZU1vZGVsQ29kZVByb3Bvc2FsKHJ1bklkLCBcIi4uL2luamVjdGVkXCIpLFxuICAgICk7XG4gICAgYXNzZXJ0LmVxdWFsKHNlZW4ubGVuZ3RoLCAxKTtcbiAgfSBmaW5hbGx5IHtcbiAgICBnbG9iYWxUaGlzLmZldGNoID0gb3JpZ2luYWw7XG4gIH1cbn0pO1xuXG50ZXN0KFwiYW4gYWJvcnRlZCBzb3VyY2UgZG93bmxvYWQgY2Fubm90IHN0YXJ0IGEgYnJvd3NlciBkb3dubG9hZCBhZnRlciByZWFkaW5nIHRoZSBibG9iXCIsIGFzeW5jIChjb250ZXh0KSA9PiB7XG4gIGNvbnN0IGNvbnRyb2xsZXIgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IG9yaWdpbmFsRmV0Y2ggPSBnbG9iYWxUaGlzLmZldGNoO1xuICBjb25zdCBvcmlnaW5hbENyZWF0ZSA9IFVSTC5jcmVhdGVPYmplY3RVUkw7XG4gIGNvbnRleHQuYWZ0ZXIoKCkgPT4ge1xuICAgIGdsb2JhbFRoaXMuZmV0Y2ggPSBvcmlnaW5hbEZldGNoO1xuICAgIFVSTC5jcmVhdGVPYmplY3RVUkwgPSBvcmlnaW5hbENyZWF0ZTtcbiAgfSk7XG4gIFVSTC5jcmVhdGVPYmplY3RVUkwgPSAoKSA9PlxuICAgIGFzc2VydC5mYWlsKFxuICAgICAgXCJtdXN0IG5vdCBjcmVhdGUgYW4gb2JqZWN0IFVSTCBhZnRlciB0aGUgb3duZXIgd2FzIGludmFsaWRhdGVkXCIsXG4gICAgKTtcbiAgY29uc3QgcmVzcG9uc2UgPSBuZXcgUmVzcG9uc2UoXCJ0ZXh0XCIpO1xuICByZXNwb25zZS5ibG9iID0gYXN5bmMgKCkgPT4ge1xuICAgIGNvbnRyb2xsZXIuYWJvcnQoKTtcbiAgICByZXR1cm4gbmV3IEJsb2IoW1widGV4dFwiXSk7XG4gIH07XG4gIGdsb2JhbFRoaXMuZmV0Y2ggPSBhc3luYyAoKSA9PiByZXNwb25zZTtcbiAgY29uc3QgY2xpZW50ID0gbmV3IENvd29ya2VyQ2xpZW50KFxuICAgIFwiL2JhY2tlbmRcIixcbiAgICBhc3luYyAoKSA9PiBcIm93bmVyLWRvd25sb2FkLXRva2VuXCIsXG4gICk7XG5cbiAgYXdhaXQgYXNzZXJ0LnJlamVjdHMoXG4gICAgY2xpZW50LmRvd25sb2FkU291cmNlRG9jdW1lbnQoXG4gICAgICB7XG4gICAgICAgIGlkOiBcIjAwMDAwMDAwLTAwMDAtNDAwMC04MDAwLTAwMDAwMDAwMDAwMVwiLFxuICAgICAgICBmaWxlbmFtZTogXCJkcmFmdC50eHRcIixcbiAgICAgICAga2luZDogXCJ0eHRcIixcbiAgICAgICAgc3RhdGU6IFwidXBsb2FkZWRcIixcbiAgICAgICAgYnl0ZV9zaXplOiA0LFxuICAgICAgfSxcbiAgICAgIGNvbnRyb2xsZXIuc2lnbmFsLFxuICAgICksXG4gICAgeyBuYW1lOiBcIkFib3J0RXJyb3JcIiB9LFxuICApO1xufSk7XG5cbnRlc3QoXCJhbiBhYm9ydGVkIGFydGlmYWN0IGRvd25sb2FkIGRvZXMgbm90IG9wZW4gYSBsYXRlIHNpZ25lZCBVUkxcIiwgYXN5bmMgKGNvbnRleHQpID0+IHtcbiAgY29uc3QgY29udHJvbGxlciA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgaWQgPSBcIjAwMDAwMDAwLTAwMDAtNDAwMC04MDAwLTAwMDAwMDAwMDAwMVwiO1xuICBjb25zdCBvcmlnaW5hbERvY3VtZW50ID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihcbiAgICBnbG9iYWxUaGlzLFxuICAgIFwiZG9jdW1lbnRcIixcbiAgKTtcbiAgbGV0IGNsaWNrcyA9IDA7XG4gIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShnbG9iYWxUaGlzLCBcImRvY3VtZW50XCIsIHtcbiAgICBjb25maWd1cmFibGU6IHRydWUsXG4gICAgdmFsdWU6IHtcbiAgICAgIGJvZHk6IHsgYXBwZW5kKCkge30gfSxcbiAgICAgIGNyZWF0ZUVsZW1lbnQ6ICgpID0+ICh7XG4gICAgICAgIGNsaWNrOiAoKSA9PiB7XG4gICAgICAgICAgY2xpY2tzICs9IDE7XG4gICAgICAgIH0sXG4gICAgICAgIHJlbW92ZSgpIHt9LFxuICAgICAgfSksXG4gICAgfSxcbiAgfSk7XG4gIGNvbnRleHQuYWZ0ZXIoKCkgPT4ge1xuICAgIGlmIChvcmlnaW5hbERvY3VtZW50KVxuICAgICAgT2JqZWN0LmRlZmluZVByb3BlcnR5KGdsb2JhbFRoaXMsIFwiZG9jdW1lbnRcIiwgb3JpZ2luYWxEb2N1bWVudCk7XG4gICAgZWxzZSBSZWZsZWN0LmRlbGV0ZVByb3BlcnR5KGdsb2JhbFRoaXMsIFwiZG9jdW1lbnRcIik7XG4gIH0pO1xuICBjb250ZXh0Lm1vY2subWV0aG9kKGdsb2JhbFRoaXMsIFwiZmV0Y2hcIiwgYXN5bmMgKCkgPT4ge1xuICAgIGNvbnRyb2xsZXIuYWJvcnQoKTtcbiAgICByZXR1cm4gUmVzcG9uc2UuanNvbih7XG4gICAgICB1cmw6IFwiaHR0cHM6Ly9vYmplY3RzLmV4YW1wbGUvc2lnbmVkLWRvd25sb2FkXCIsXG4gICAgICBjb250ZW50X3BhdGg6IG51bGwsXG4gICAgfSk7XG4gIH0pO1xuICBjb25zdCBjbGllbnQgPSBuZXcgQ293b3JrZXJDbGllbnQoXG4gICAgXCIvYmFja2VuZFwiLFxuICAgIGFzeW5jICgpID0+IFwib3duZXItZG93bmxvYWQtdG9rZW5cIixcbiAgKTtcbiAgYXdhaXQgYXNzZXJ0LnJlamVjdHMoXG4gICAgY2xpZW50LmRvd25sb2FkKFxuICAgICAge1xuICAgICAgICBpZCxcbiAgICAgICAgZmlsZW5hbWU6IFwicHJpdmF0ZS5wZGZcIixcbiAgICAgICAgY29udGVudF90eXBlOiBcImFwcGxpY2F0aW9uL3BkZlwiLFxuICAgICAgICBieXRlX3NpemU6IDEsXG4gICAgICAgIHNoYTI1NjogXCJhXCIucmVwZWF0KDY0KSxcbiAgICAgIH0sXG4gICAgICBjb250cm9sbGVyLnNpZ25hbCxcbiAgICApLFxuICAgIHsgbmFtZTogXCJBYm9ydEVycm9yXCIgfSxcbiAgKTtcbiAgYXNzZXJ0LmVxdWFsKGNsaWNrcywgMCk7XG59KTtcblxudGVzdChcInRleHQgYXJ0aWZhY3QgcmVhZGVyIGZldGNoZXMgb25seSB0aGUgYXV0aGVudGljYXRlZCBvd25lci1ib3VuZCBjb250ZW50IHJvdXRlIGFuZCB2ZXJpZmllcyBpdHMgZGlnZXN0XCIsIGFzeW5jICgpID0+IHtcbiAgY29uc3Qgb3JpZ2luYWwgPSBnbG9iYWxUaGlzLmZldGNoO1xuICBjb25zdCBzZWVuOiB7IHVybDogc3RyaW5nOyBvcHRpb25zPzogUmVxdWVzdEluaXQgfVtdID0gW107XG4gIGNvbnN0IGlkID0gXCJhYWFhYWFhYS1hYWFhLWFhYWEtYWFhYS1hYWFhYWFhYWFhYWFcIjtcbiAgY29uc3QgY29udGVudCA9IFwiIyBSZXZpZXdlZCBkcmFmdFxcblx1MDlBQ1x1MDlCRVx1MDk4Mlx1MDlCMlx1MDlCRSB0ZXh0XCI7XG4gIGNvbnN0IGJ5dGVzID0gbmV3IFRleHRFbmNvZGVyKCkuZW5jb2RlKGNvbnRlbnQpO1xuICBjb25zdCBkaWdlc3QgPSBhd2FpdCBjcnlwdG8uc3VidGxlLmRpZ2VzdChcIlNIQS0yNTZcIiwgYnl0ZXMpO1xuICBjb25zdCBzaGEyNTYgPSBBcnJheS5mcm9tKG5ldyBVaW50OEFycmF5KGRpZ2VzdCksIChieXRlKSA9PlxuICAgIGJ5dGUudG9TdHJpbmcoMTYpLnBhZFN0YXJ0KDIsIFwiMFwiKSxcbiAgKS5qb2luKFwiXCIpO1xuICBnbG9iYWxUaGlzLmZldGNoID0gKGFzeW5jICh1cmwsIG9wdGlvbnMpID0+IHtcbiAgICBzZWVuLnB1c2goeyB1cmw6IFN0cmluZyh1cmwpLCBvcHRpb25zIH0pO1xuICAgIGlmIChTdHJpbmcodXJsKS5lbmRzV2l0aChgL2FydGlmYWN0cy8ke2lkfS9kb3dubG9hZGApKSB7XG4gICAgICByZXR1cm4gbmV3IFJlc3BvbnNlKFxuICAgICAgICBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgICAgdXJsOiBudWxsLFxuICAgICAgICAgIGNvbnRlbnRfcGF0aDogYC9hcGkvdjEvYXJ0aWZhY3RzLyR7aWR9L2NvbnRlbnRgLFxuICAgICAgICB9KSxcbiAgICAgICAge1xuICAgICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgfSxcbiAgICAgICk7XG4gICAgfVxuICAgIGlmIChTdHJpbmcodXJsKS5lbmRzV2l0aChgL2FydGlmYWN0cy8ke2lkfS9jb250ZW50YCkpIHtcbiAgICAgIHJldHVybiBuZXcgUmVzcG9uc2UoY29udGVudCwge1xuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwidGV4dC9tYXJrZG93bjsgY2hhcnNldD11dGYtOFwiIH0sXG4gICAgICB9KTtcbiAgICB9XG4gICAgdGhyb3cgbmV3IEVycm9yKFwiVW5leHBlY3RlZCBhcnRpZmFjdCByb3V0ZVwiKTtcbiAgfSkgYXMgdHlwZW9mIGZldGNoO1xuICB0cnkge1xuICAgIGNvbnN0IGNsaWVudCA9IG5ldyBDb3dvcmtlckNsaWVudChcbiAgICAgIFwiL2JhY2tlbmRcIixcbiAgICAgIGFzeW5jICgpID0+IFwib3duZXItYXJ0aWZhY3QtdG9rZW5cIixcbiAgICApO1xuICAgIGNvbnN0IHJlc3VsdCA9IGF3YWl0IGNsaWVudC5yZWFkVGV4dEFydGlmYWN0KHtcbiAgICAgIGlkLFxuICAgICAgZmlsZW5hbWU6IFwicmV2aWV3Lm1kXCIsXG4gICAgICBjb250ZW50X3R5cGU6IFwidGV4dC9tYXJrZG93blwiLFxuICAgICAgYnl0ZV9zaXplOiBieXRlcy5ieXRlTGVuZ3RoLFxuICAgICAgc2hhMjU2LFxuICAgIH0pO1xuICAgIGFzc2VydC5lcXVhbChyZXN1bHQsIGNvbnRlbnQpO1xuICAgIGFzc2VydC5lcXVhbChzZWVuLmxlbmd0aCwgMik7XG4gICAgYXNzZXJ0LmVxdWFsKHNlZW5bMF0udXJsLCBgL2JhY2tlbmQvYXBpL3YxL2FydGlmYWN0cy8ke2lkfS9kb3dubG9hZGApO1xuICAgIGFzc2VydC5lcXVhbChzZWVuWzFdLnVybCwgYC9iYWNrZW5kL2FwaS92MS9hcnRpZmFjdHMvJHtpZH0vY29udGVudGApO1xuICAgIGZvciAoY29uc3QgcmVxdWVzdCBvZiBzZWVuKSB7XG4gICAgICBhc3NlcnQuZXF1YWwoXG4gICAgICAgIG5ldyBIZWFkZXJzKHJlcXVlc3Qub3B0aW9ucz8uaGVhZGVycykuZ2V0KFwiQXV0aG9yaXphdGlvblwiKSxcbiAgICAgICAgXCJCZWFyZXIgb3duZXItYXJ0aWZhY3QtdG9rZW5cIixcbiAgICAgICk7XG4gICAgICBhc3NlcnQuZXF1YWwocmVxdWVzdC5vcHRpb25zPy5jcmVkZW50aWFscywgXCJvbWl0XCIpO1xuICAgICAgYXNzZXJ0LmVxdWFsKHJlcXVlc3Qub3B0aW9ucz8ucmVkaXJlY3QsIFwiZXJyb3JcIik7XG4gICAgfVxuICB9IGZpbmFsbHkge1xuICAgIGdsb2JhbFRoaXMuZmV0Y2ggPSBvcmlnaW5hbDtcbiAgfVxufSk7XG5cbnRlc3QoXCJ0ZXh0IGFydGlmYWN0IHJlYWRlciBpZ25vcmVzIHNpZ25lZCBzdG9yYWdlIFVSTHMgYW5kIHN0aWxsIHVzZXMgdGhlIG93bmVyLWF1dGhlbnRpY2F0ZWQgY29udGVudCByb3V0ZVwiLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IG9yaWdpbmFsID0gZ2xvYmFsVGhpcy5mZXRjaDtcbiAgY29uc3Qgc2VlbjogeyB1cmw6IHN0cmluZzsgb3B0aW9ucz86IFJlcXVlc3RJbml0IH1bXSA9IFtdO1xuICBjb25zdCBpZCA9IFwiYmJiYmJiYmItYmJiYi00YmJiLThiYmItYmJiYmJiYmJiYmJiXCI7XG4gIGNvbnN0IGNvbnRlbnQgPSBcIkEgcGxhaW4gdGV4dCByZXN1bHRcIjtcbiAgY29uc3QgYnl0ZXMgPSBuZXcgVGV4dEVuY29kZXIoKS5lbmNvZGUoY29udGVudCk7XG4gIGNvbnN0IGRpZ2VzdCA9IGF3YWl0IGNyeXB0by5zdWJ0bGUuZGlnZXN0KFwiU0hBLTI1NlwiLCBieXRlcyk7XG4gIGNvbnN0IHNoYTI1NiA9IEFycmF5LmZyb20obmV3IFVpbnQ4QXJyYXkoZGlnZXN0KSwgKGJ5dGUpID0+XG4gICAgYnl0ZS50b1N0cmluZygxNikucGFkU3RhcnQoMiwgXCIwXCIpLFxuICApLmpvaW4oXCJcIik7XG4gIGdsb2JhbFRoaXMuZmV0Y2ggPSAoYXN5bmMgKHVybCwgb3B0aW9ucykgPT4ge1xuICAgIHNlZW4ucHVzaCh7IHVybDogU3RyaW5nKHVybCksIG9wdGlvbnMgfSk7XG4gICAgaWYgKFN0cmluZyh1cmwpLmVuZHNXaXRoKGAvYXJ0aWZhY3RzLyR7aWR9L2Rvd25sb2FkYCkpIHtcbiAgICAgIHJldHVybiBuZXcgUmVzcG9uc2UoXG4gICAgICAgIEpTT04uc3RyaW5naWZ5KHtcbiAgICAgICAgICB1cmw6IFwiaHR0cHM6Ly9vYmplY3RzLmV4YW1wbGUvc2lnbmVkLWRvd25sb2FkXCIsXG4gICAgICAgICAgY29udGVudF9wYXRoOiBudWxsLFxuICAgICAgICB9KSxcbiAgICAgICAge1xuICAgICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgfSxcbiAgICAgICk7XG4gICAgfVxuICAgIGlmIChTdHJpbmcodXJsKS5lbmRzV2l0aChgL2FydGlmYWN0cy8ke2lkfS9jb250ZW50YCkpIHtcbiAgICAgIHJldHVybiBuZXcgUmVzcG9uc2UoY29udGVudCwge1xuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwidGV4dC9wbGFpbjsgY2hhcnNldD11dGYtOFwiIH0sXG4gICAgICB9KTtcbiAgICB9XG4gICAgdGhyb3cgbmV3IEVycm9yKFwiVW5leHBlY3RlZCBhcnRpZmFjdCByb3V0ZVwiKTtcbiAgfSkgYXMgdHlwZW9mIGZldGNoO1xuICB0cnkge1xuICAgIGNvbnN0IGNsaWVudCA9IG5ldyBDb3dvcmtlckNsaWVudChcbiAgICAgIFwiL2JhY2tlbmRcIixcbiAgICAgIGFzeW5jICgpID0+IFwib3duZXItYXJ0aWZhY3QtdG9rZW5cIixcbiAgICApO1xuICAgIGFzc2VydC5lcXVhbChcbiAgICAgIGF3YWl0IGNsaWVudC5yZWFkVGV4dEFydGlmYWN0KHtcbiAgICAgICAgaWQsXG4gICAgICAgIGZpbGVuYW1lOiBcIm5vdGVzLnR4dFwiLFxuICAgICAgICBjb250ZW50X3R5cGU6IFwidGV4dC9wbGFpblwiLFxuICAgICAgICBieXRlX3NpemU6IGJ5dGVzLmJ5dGVMZW5ndGgsXG4gICAgICAgIHNoYTI1NixcbiAgICAgIH0pLFxuICAgICAgY29udGVudCxcbiAgICApO1xuICAgIGFzc2VydC5kZWVwRXF1YWwoXG4gICAgICBzZWVuLm1hcCgocmVxdWVzdCkgPT4gcmVxdWVzdC51cmwpLFxuICAgICAgW1xuICAgICAgICBgL2JhY2tlbmQvYXBpL3YxL2FydGlmYWN0cy8ke2lkfS9kb3dubG9hZGAsXG4gICAgICAgIGAvYmFja2VuZC9hcGkvdjEvYXJ0aWZhY3RzLyR7aWR9L2NvbnRlbnRgLFxuICAgICAgXSxcbiAgICApO1xuICAgIGFzc2VydC5vayhcbiAgICAgIHNlZW4uZXZlcnkoXG4gICAgICAgIChyZXF1ZXN0KSA9PlxuICAgICAgICAgIG5ldyBIZWFkZXJzKHJlcXVlc3Qub3B0aW9ucz8uaGVhZGVycykuZ2V0KFwiQXV0aG9yaXphdGlvblwiKSA9PT1cbiAgICAgICAgICBcIkJlYXJlciBvd25lci1hcnRpZmFjdC10b2tlblwiLFxuICAgICAgKSxcbiAgICApO1xuICB9IGZpbmFsbHkge1xuICAgIGdsb2JhbFRoaXMuZmV0Y2ggPSBvcmlnaW5hbDtcbiAgfVxufSk7XG5cbnRlc3QoXCJ0ZXh0IGFydGlmYWN0IHJlYWRlciByZWplY3RzIGNvbnRlbnQgd2hvc2UgZGlnZXN0IGRvZXMgbm90IG1hdGNoIHNhdmVkIG1ldGFkYXRhXCIsIGFzeW5jICgpID0+IHtcbiAgY29uc3Qgb3JpZ2luYWwgPSBnbG9iYWxUaGlzLmZldGNoO1xuICBjb25zdCBpZCA9IFwiY2NjY2NjY2MtY2NjYy00Y2NjLThjY2MtY2NjY2NjY2NjY2NjXCI7XG4gIGNvbnN0IGNvbnRlbnQgPSBcInRhbXBlcmVkIHRleHRcIjtcbiAgY29uc3QgYnl0ZXMgPSBuZXcgVGV4dEVuY29kZXIoKS5lbmNvZGUoY29udGVudCk7XG4gIGdsb2JhbFRoaXMuZmV0Y2ggPSAoYXN5bmMgKHVybCkgPT5cbiAgICBTdHJpbmcodXJsKS5lbmRzV2l0aChcIi9kb3dubG9hZFwiKVxuICAgICAgPyBuZXcgUmVzcG9uc2UoXG4gICAgICAgICAgSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgICAgdXJsOiBudWxsLFxuICAgICAgICAgICAgY29udGVudF9wYXRoOiBgL2FwaS92MS9hcnRpZmFjdHMvJHtpZH0vY29udGVudGAsXG4gICAgICAgICAgfSksXG4gICAgICAgICAgeyBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0gfSxcbiAgICAgICAgKVxuICAgICAgOiBuZXcgUmVzcG9uc2UoY29udGVudCwge1xuICAgICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJ0ZXh0L3BsYWluXCIgfSxcbiAgICAgICAgfSkpIGFzIHR5cGVvZiBmZXRjaDtcbiAgdHJ5IHtcbiAgICBjb25zdCBjbGllbnQgPSBuZXcgQ293b3JrZXJDbGllbnQoXG4gICAgICBcIi9iYWNrZW5kXCIsXG4gICAgICBhc3luYyAoKSA9PiBcIm93bmVyLWFydGlmYWN0LXRva2VuXCIsXG4gICAgKTtcbiAgICBhd2FpdCBhc3NlcnQucmVqZWN0cyhcbiAgICAgIGNsaWVudC5yZWFkVGV4dEFydGlmYWN0KHtcbiAgICAgICAgaWQsXG4gICAgICAgIGZpbGVuYW1lOiBcIm5vdGVzLnR4dFwiLFxuICAgICAgICBjb250ZW50X3R5cGU6IFwidGV4dC9wbGFpblwiLFxuICAgICAgICBieXRlX3NpemU6IGJ5dGVzLmJ5dGVMZW5ndGgsXG4gICAgICAgIHNoYTI1NjogXCJkXCIucmVwZWF0KDY0KSxcbiAgICAgIH0pLFxuICAgICAgKGVycm9yKSA9PiBlcnJvciBpbnN0YW5jZW9mIFdvcmtzcGFjZUVycm9yLFxuICAgICk7XG4gIH0gZmluYWxseSB7XG4gICAgZ2xvYmFsVGhpcy5mZXRjaCA9IG9yaWdpbmFsO1xuICB9XG59KTtcblxudGVzdChcInRleHQgYXJ0aWZhY3QgcmVhZGVyIHJlamVjdHMgYmluYXJ5IGZpbGVzIGJlZm9yZSBtYWtpbmcgYSByZXF1ZXN0XCIsIGFzeW5jICgpID0+IHtcbiAgY29uc3Qgb3JpZ2luYWwgPSBnbG9iYWxUaGlzLmZldGNoO1xuICBsZXQgcmVxdWVzdHMgPSAwO1xuICBnbG9iYWxUaGlzLmZldGNoID0gKGFzeW5jICgpID0+IHtcbiAgICByZXF1ZXN0cyArPSAxO1xuICAgIHRocm93IG5ldyBFcnJvcihcIm11c3Qgbm90IGZldGNoIGJpbmFyeSBjb250ZW50XCIpO1xuICB9KSBhcyB0eXBlb2YgZmV0Y2g7XG4gIHRyeSB7XG4gICAgY29uc3QgY2xpZW50ID0gbmV3IENvd29ya2VyQ2xpZW50KFxuICAgICAgXCIvYmFja2VuZFwiLFxuICAgICAgYXN5bmMgKCkgPT4gXCJvd25lci1hcnRpZmFjdC10b2tlblwiLFxuICAgICk7XG4gICAgYXdhaXQgYXNzZXJ0LnJlamVjdHMoXG4gICAgICBjbGllbnQucmVhZFRleHRBcnRpZmFjdCh7XG4gICAgICAgIGlkOiBcImFhYWFhYWFhLWFhYWEtYWFhYS1hYWFhLWFhYWFhYWFhYWFhYVwiLFxuICAgICAgICBmaWxlbmFtZTogXCJyZXBvcnQucGRmXCIsXG4gICAgICAgIGNvbnRlbnRfdHlwZTogXCJhcHBsaWNhdGlvbi9wZGZcIixcbiAgICAgICAgYnl0ZV9zaXplOiAxMDAsXG4gICAgICAgIHNoYTI1NjogXCJiXCIucmVwZWF0KDY0KSxcbiAgICAgIH0pLFxuICAgICAgKGVycm9yKSA9PiBlcnJvciBpbnN0YW5jZW9mIFdvcmtzcGFjZUVycm9yLFxuICAgICk7XG4gICAgYXNzZXJ0LmVxdWFsKHJlcXVlc3RzLCAwKTtcbiAgfSBmaW5hbGx5IHtcbiAgICBnbG9iYWxUaGlzLmZldGNoID0gb3JpZ2luYWw7XG4gIH1cbn0pO1xuXG50ZXN0KFwiY29udmVyc2F0aW9uIHJlcGx5IHN0cmVhbSB1c2VzIGF1dGhlbnRpY2F0ZWQgZmV0Y2ggYW5kIHB1Ymxpc2hlcyBwYXJ0aWFsIHJlcGxpZXNcIiwgYXN5bmMgKCkgPT4ge1xuICBjb25zdCBvcmlnaW5hbCA9IGdsb2JhbFRoaXMuZmV0Y2g7XG4gIGNvbnN0IHNlZW46IHsgdXJsOiBzdHJpbmc7IG9wdGlvbnM/OiBSZXF1ZXN0SW5pdCB9W10gPSBbXTtcbiAgY29uc3QgZW5jb2RlciA9IG5ldyBUZXh0RW5jb2RlcigpO1xuICBjb25zdCBzbmFwc2hvdCA9IHtcbiAgICBzdGF0ZTogXCJnZW5lcmF0aW5nXCIsXG4gICAgdGV4dDogXCJcIixcbiAgICBjb250ZXh0X3RydW5jYXRlZDogZmFsc2UsXG4gICAgc3RhcnRlZF9hdDogXCIyMDI2LTExLTA0VDEwOjAwOjAwWlwiLFxuICB9O1xuICBjb25zdCBjb21wbGV0ZWQgPSB7XG4gICAgc3RhdGU6IFwiY29tcGxldGVkXCIsXG4gICAgdGV4dDogXCJcdTA5QUNcdTA5QkVcdTA5ODJcdTA5QjJcdTA5QkUgXHUwOTg5XHUwOUE0XHUwOUNEXHUwOUE0XHUwOUIwXCIsXG4gICAgY29udGV4dF90cnVuY2F0ZWQ6IGZhbHNlLFxuICAgIGNvbXBsZXRlZF9hdDogXCIyMDI2LTExLTA0VDEwOjAwOjAyWlwiLFxuICB9O1xuICBjb25zdCBmcmFtZXMgPSBbXG4gICAgYGV2ZW50OiBzbmFwc2hvdFxcclxcbmRhdGE6ICR7SlNPTi5zdHJpbmdpZnkoc25hcHNob3QpfVxcclxcblxcclxcbmAsXG4gICAgYGV2ZW50OiBkZWx0YVxcclxcbmRhdGE6ICR7SlNPTi5zdHJpbmdpZnkoeyBkZWx0YTogXCJcdTA5QUNcdTA5QkVcdTA5ODJcdTA5QjJcdTA5QkUgXCIgfSl9XFxyXFxuXFxyXFxuYCxcbiAgICBgZXZlbnQ6IGRlbHRhXFxyXFxuZGF0YTogJHtKU09OLnN0cmluZ2lmeSh7IGRlbHRhOiBcIlx1MDk4OVx1MDlBNFx1MDlDRFx1MDlBNFx1MDlCMFwiIH0pfVxcclxcblxcclxcbmAsXG4gICAgYGV2ZW50OiBmaW5hbFxcclxcbmRhdGE6ICR7SlNPTi5zdHJpbmdpZnkoY29tcGxldGVkKX1cXHJcXG5cXHJcXG5gLFxuICBdO1xuICBjb25zdCBieXRlcyA9IGVuY29kZXIuZW5jb2RlKGZyYW1lcy5qb2luKFwiXCIpKTtcbiAgY29uc3QgY2h1bmtzID0gW1xuICAgIGJ5dGVzLnNsaWNlKDAsIDkpLFxuICAgIGJ5dGVzLnNsaWNlKDksIDQxKSxcbiAgICBieXRlcy5zbGljZSg0MSwgNzkpLFxuICAgIGJ5dGVzLnNsaWNlKDc5KSxcbiAgXTtcbiAgY29uc3QgYm9keSA9IG5ldyBSZWFkYWJsZVN0cmVhbTxVaW50OEFycmF5Pih7XG4gICAgc3RhcnQoY29udHJvbGxlcikge1xuICAgICAgZm9yIChjb25zdCBjaHVuayBvZiBjaHVua3MpIGNvbnRyb2xsZXIuZW5xdWV1ZShjaHVuayk7XG4gICAgICBjb250cm9sbGVyLmNsb3NlKCk7XG4gICAgfSxcbiAgfSk7XG4gIGdsb2JhbFRoaXMuZmV0Y2ggPSAoYXN5bmMgKHVybCwgb3B0aW9ucykgPT4ge1xuICAgIHNlZW4ucHVzaCh7IHVybDogU3RyaW5nKHVybCksIG9wdGlvbnMgfSk7XG4gICAgcmV0dXJuIG5ldyBSZXNwb25zZShib2R5LCB7XG4gICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwidGV4dC9ldmVudC1zdHJlYW07IGNoYXJzZXQ9dXRmLThcIiB9LFxuICAgIH0pO1xuICB9KSBhcyB0eXBlb2YgZmV0Y2g7XG4gIHRyeSB7XG4gICAgY29uc3QgY2xpZW50ID0gbmV3IENvd29ya2VyQ2xpZW50KFxuICAgICAgXCIvYmFja2VuZFwiLFxuICAgICAgYXN5bmMgKCkgPT4gXCJzdHJlYW0tdGVzdC10b2tlblwiLFxuICAgICk7XG4gICAgY29uc3QgdXBkYXRlczogeyBzdGF0ZTogc3RyaW5nOyB0ZXh0OiBzdHJpbmcgfVtdID0gW107XG4gICAgY29uc3QgcHJvamVjdElkID0gXCIwMDAwMDAwMy0wMDAwLTQwMDAtODAwMC0wMDAwMDAwMDAwMDBcIjtcbiAgICBjb25zdCByZXBseSA9IGF3YWl0IGNsaWVudC5yZXBseVRvQ29udmVyc2F0aW9uTWVzc2FnZVN0cmVhbShcbiAgICAgIFwiMDAwMDAwMDEtMDAwMC00MDAwLTgwMDAtMDAwMDAwMDAwMDAwXCIsXG4gICAgICBcIjAwMDAwMDAyLTAwMDAtNDAwMC04MDAwLTAwMDAwMDAwMDAwMFwiLFxuICAgICAgMyxcbiAgICAgICh2YWx1ZSkgPT4gdXBkYXRlcy5wdXNoKHsgc3RhdGU6IHZhbHVlLnN0YXRlLCB0ZXh0OiB2YWx1ZS50ZXh0IH0pLFxuICAgICAgdW5kZWZpbmVkLFxuICAgICAgcHJvamVjdElkLFxuICAgICk7XG4gICAgYXNzZXJ0LmVxdWFsKHJlcGx5LnN0YXRlLCBcImNvbXBsZXRlZFwiKTtcbiAgICBhc3NlcnQuZXF1YWwocmVwbHkudGV4dCwgXCJcdTA5QUNcdTA5QkVcdTA5ODJcdTA5QjJcdTA5QkUgXHUwOTg5XHUwOUE0XHUwOUNEXHUwOUE0XHUwOUIwXCIpO1xuICAgIGFzc2VydC5kZWVwRXF1YWwodXBkYXRlcywgW1xuICAgICAgeyBzdGF0ZTogXCJnZW5lcmF0aW5nXCIsIHRleHQ6IFwiXCIgfSxcbiAgICAgIHsgc3RhdGU6IFwiZ2VuZXJhdGluZ1wiLCB0ZXh0OiBcIlx1MDlBQ1x1MDlCRVx1MDk4Mlx1MDlCMlx1MDlCRSBcIiB9LFxuICAgICAgeyBzdGF0ZTogXCJnZW5lcmF0aW5nXCIsIHRleHQ6IFwiXHUwOUFDXHUwOUJFXHUwOTgyXHUwOUIyXHUwOUJFIFx1MDk4OVx1MDlBNFx1MDlDRFx1MDlBNFx1MDlCMFwiIH0sXG4gICAgICB7IHN0YXRlOiBcImNvbXBsZXRlZFwiLCB0ZXh0OiBcIlx1MDlBQ1x1MDlCRVx1MDk4Mlx1MDlCMlx1MDlCRSBcdTA5ODlcdTA5QTRcdTA5Q0RcdTA5QTRcdTA5QjBcIiB9LFxuICAgIF0pO1xuICAgIGFzc2VydC5lcXVhbChcbiAgICAgIHNlZW5bMF0udXJsLFxuICAgICAgXCIvYmFja2VuZC9hcGkvdjEvY29udmVyc2F0aW9ucy8wMDAwMDAwMS0wMDAwLTQwMDAtODAwMC0wMDAwMDAwMDAwMDAvbWVzc2FnZXMvMDAwMDAwMDItMDAwMC00MDAwLTgwMDAtMDAwMDAwMDAwMDAwL3JlcGx5L3N0cmVhbVwiLFxuICAgICk7XG4gICAgYXNzZXJ0LmVxdWFsKHNlZW5bMF0ub3B0aW9ucz8ubWV0aG9kLCBcIlBPU1RcIik7XG4gICAgY29uc3QgaGVhZGVycyA9IG5ldyBIZWFkZXJzKHNlZW5bMF0ub3B0aW9ucz8uaGVhZGVycyk7XG4gICAgYXNzZXJ0LmVxdWFsKGhlYWRlcnMuZ2V0KFwiQXV0aG9yaXphdGlvblwiKSwgXCJCZWFyZXIgc3RyZWFtLXRlc3QtdG9rZW5cIik7XG4gICAgYXNzZXJ0LmVxdWFsKGhlYWRlcnMuZ2V0KFwiQWNjZXB0XCIpLCBcInRleHQvZXZlbnQtc3RyZWFtXCIpO1xuICAgIGFzc2VydC5lcXVhbChoZWFkZXJzLmdldChcIkNvbnRlbnQtVHlwZVwiKSwgXCJhcHBsaWNhdGlvbi9qc29uXCIpO1xuICAgIGFzc2VydC5lcXVhbChzZWVuWzBdLm9wdGlvbnM/LmNyZWRlbnRpYWxzLCBcIm9taXRcIik7XG4gICAgYXNzZXJ0LmVxdWFsKHNlZW5bMF0ub3B0aW9ucz8ucmVkaXJlY3QsIFwiZXJyb3JcIik7XG4gICAgYXNzZXJ0LmVxdWFsKHNlZW5bMF0ub3B0aW9ucz8uY2FjaGUsIFwibm8tc3RvcmVcIik7XG4gICAgYXNzZXJ0LmRlZXBFcXVhbChKU09OLnBhcnNlKFN0cmluZyhzZWVuWzBdLm9wdGlvbnM/LmJvZHkpKSwge1xuICAgICAgZXhwZWN0ZWRfc2VxdWVuY2U6IDMsXG4gICAgICBwcm9qZWN0X2lkOiBwcm9qZWN0SWQsXG4gICAgfSk7XG4gIH0gZmluYWxseSB7XG4gICAgZ2xvYmFsVGhpcy5mZXRjaCA9IG9yaWdpbmFsO1xuICB9XG59KTtcblxudGVzdChcImNvbnZlcnNhdGlvbiByZXBseSBzdHJlYW0gcmVqZWN0cyBtYWxmb3JtZWQgb3IgaW5jb21wbGV0ZSBldmVudHNcIiwgYXN5bmMgKCkgPT4ge1xuICBjb25zdCBvcmlnaW5hbCA9IGdsb2JhbFRoaXMuZmV0Y2g7XG4gIGdsb2JhbFRoaXMuZmV0Y2ggPSAoYXN5bmMgKCkgPT5cbiAgICBuZXcgUmVzcG9uc2UoXG4gICAgICBbXCJldmVudDogZGVsdGFcIiwgJ2RhdGE6IHtcImRlbHRhXCI6XCJvcnBoYW5cIn0nLCBcIlwiLCBcIlwiXS5qb2luKFwiXFxuXCIpLFxuICAgICAgeyBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwidGV4dC9ldmVudC1zdHJlYW1cIiB9IH0sXG4gICAgKSkgYXMgdHlwZW9mIGZldGNoO1xuICB0cnkge1xuICAgIGNvbnN0IGNsaWVudCA9IG5ldyBDb3dvcmtlckNsaWVudChcbiAgICAgIFwiL2JhY2tlbmRcIixcbiAgICAgIGFzeW5jICgpID0+IFwic3RyZWFtLXRlc3QtdG9rZW5cIixcbiAgICApO1xuICAgIGF3YWl0IGFzc2VydC5yZWplY3RzKFxuICAgICAgY2xpZW50LnJlcGx5VG9Db252ZXJzYXRpb25NZXNzYWdlU3RyZWFtKFxuICAgICAgICBcIjAwMDAwMDAxLTAwMDAtNDAwMC04MDAwLTAwMDAwMDAwMDAwMFwiLFxuICAgICAgICBcIjAwMDAwMDAyLTAwMDAtNDAwMC04MDAwLTAwMDAwMDAwMDAwMFwiLFxuICAgICAgICAxLFxuICAgICAgICAoKSA9PiB1bmRlZmluZWQsXG4gICAgICApLFxuICAgICk7XG4gIH0gZmluYWxseSB7XG4gICAgZ2xvYmFsVGhpcy5mZXRjaCA9IG9yaWdpbmFsO1xuICB9XG59KTtcblxudGVzdChcbiAgXCJjb252ZXJzYXRpb24gcmVwbHkgcHVibGlzaGVzIGl0cyBzbmFwc2hvdCBiZWZvcmUgRU9GIGFuZCBhYm9ydHMgdGhlIHBlbmRpbmcgYm9keSByZWFkXCIsXG4gIHsgdGltZW91dDogMjAwMCB9LFxuICBhc3luYyAoY29udGV4dCkgPT4ge1xuICAgIGNvbnN0IGNvbnRyb2xsZXIgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gICAgY29uc3Qgc25hcHNob3QgPSB7XG4gICAgICBzdGF0ZTogXCJnZW5lcmF0aW5nXCIsXG4gICAgICB0ZXh0OiBcIlx1MDlBQ1x1MDlCRVx1MDk4Mlx1MDlCMlx1MDlCRVwiLFxuICAgICAgY29udGV4dF90cnVuY2F0ZWQ6IGZhbHNlLFxuICAgIH07XG4gICAgY29uc3QgYm9keUJ5dGVzID0gbmV3IFRleHRFbmNvZGVyKCkuZW5jb2RlKFxuICAgICAgYGV2ZW50OiBzbmFwc2hvdFxcbmRhdGE6ICR7SlNPTi5zdHJpbmdpZnkoc25hcHNob3QpfVxcblxcbmAsXG4gICAgKTtcbiAgICBsZXQgcmVxdWVzdFNpZ25hbDogQWJvcnRTaWduYWwgfCBudWxsIHwgdW5kZWZpbmVkO1xuICAgIGxldCByZWNlaXZlU25hcHNob3QhOiAodGV4dDogc3RyaW5nKSA9PiB2b2lkO1xuICAgIGNvbnN0IGZpcnN0VXBkYXRlID0gbmV3IFByb21pc2U8c3RyaW5nPigocmVzb2x2ZSkgPT4ge1xuICAgICAgcmVjZWl2ZVNuYXBzaG90ID0gcmVzb2x2ZTtcbiAgICB9KTtcbiAgICBjb250ZXh0Lm1vY2subWV0aG9kKFxuICAgICAgZ2xvYmFsVGhpcyxcbiAgICAgIFwiZmV0Y2hcIixcbiAgICAgIChfdXJsOiBzdHJpbmcsIG9wdGlvbnM6IFJlcXVlc3RJbml0KSA9PiB7XG4gICAgICAgIHJlcXVlc3RTaWduYWwgPSBvcHRpb25zLnNpZ25hbDtcbiAgICAgICAgY29uc3QgYm9keSA9IG5ldyBSZWFkYWJsZVN0cmVhbTxVaW50OEFycmF5Pih7XG4gICAgICAgICAgc3RhcnQoc3RyZWFtKSB7XG4gICAgICAgICAgICBzdHJlYW0uZW5xdWV1ZShib2R5Qnl0ZXMpO1xuICAgICAgICAgICAgcmVxdWVzdFNpZ25hbD8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAgICAgICAgICAgXCJhYm9ydFwiLFxuICAgICAgICAgICAgICAoKSA9PiBzdHJlYW0uZXJyb3IocmVxdWVzdFNpZ25hbD8ucmVhc29uKSxcbiAgICAgICAgICAgICAgeyBvbmNlOiB0cnVlIH0sXG4gICAgICAgICAgICApO1xuICAgICAgICAgIH0sXG4gICAgICAgIH0pO1xuICAgICAgICByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKFxuICAgICAgICAgIG5ldyBSZXNwb25zZShib2R5LCB7XG4gICAgICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwidGV4dC9ldmVudC1zdHJlYW1cIiB9LFxuICAgICAgICAgIH0pLFxuICAgICAgICApO1xuICAgICAgfSxcbiAgICApO1xuICAgIGNvbnN0IGNsaWVudCA9IG5ldyBDb3dvcmtlckNsaWVudChcIi9iYWNrZW5kXCIsIGFzeW5jICgpID0+IFwiZml4dHVyZS10b2tlblwiKTtcbiAgICBjb25zdCBwZW5kaW5nID0gY2xpZW50LnJlcGx5VG9Db252ZXJzYXRpb25NZXNzYWdlU3RyZWFtKFxuICAgICAgXCIwMDAwMDAwMS0wMDAwLTQwMDAtODAwMC0wMDAwMDAwMDAwMDBcIixcbiAgICAgIFwiMDAwMDAwMDItMDAwMC00MDAwLTgwMDAtMDAwMDAwMDAwMDAwXCIsXG4gICAgICAxLFxuICAgICAgKHJlcGx5KSA9PiByZWNlaXZlU25hcHNob3QocmVwbHkudGV4dCksXG4gICAgICBjb250cm9sbGVyLnNpZ25hbCxcbiAgICApO1xuICAgIGNvbnN0IGFib3J0cyA9IGFzc2VydC5yZWplY3RzKHBlbmRpbmcsIHsgbmFtZTogXCJBYm9ydEVycm9yXCIgfSk7XG4gICAgY29uc3QgZGVhZGxpbmUgPSBBYm9ydFNpZ25hbC50aW1lb3V0KDUwMCk7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHVwZGF0ZSA9IGF3YWl0IFByb21pc2UucmFjZShbXG4gICAgICAgIGZpcnN0VXBkYXRlLFxuICAgICAgICBuZXcgUHJvbWlzZTxzdHJpbmc+KChfcmVzb2x2ZSwgcmVqZWN0KSA9PlxuICAgICAgICAgIGRlYWRsaW5lLmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgICAgICAgICBcImFib3J0XCIsXG4gICAgICAgICAgICAoKSA9PlxuICAgICAgICAgICAgICByZWplY3QoXG4gICAgICAgICAgICAgICAgbmV3IEVycm9yKFxuICAgICAgICAgICAgICAgICAgXCJTbmFwc2hvdCBkaWQgbm90IGFycml2ZSB3aGlsZSB0aGUgcmVzcG9uc2UgYm9keSB3YXMgb3Blbi5cIixcbiAgICAgICAgICAgICAgICApLFxuICAgICAgICAgICAgICApLFxuICAgICAgICAgICAgeyBvbmNlOiB0cnVlIH0sXG4gICAgICAgICAgKSxcbiAgICAgICAgKSxcbiAgICAgIF0pO1xuICAgICAgYXNzZXJ0LmVxdWFsKHVwZGF0ZSwgc25hcHNob3QudGV4dCk7XG4gICAgICBhc3NlcnQuZXF1YWwocmVxdWVzdFNpZ25hbD8uYWJvcnRlZCwgZmFsc2UpO1xuICAgIH0gZmluYWxseSB7XG4gICAgICBjb250cm9sbGVyLmFib3J0KCk7XG4gICAgICBhd2FpdCBhYm9ydHM7XG4gICAgfVxuICAgIGFzc2VydC5lcXVhbChyZXF1ZXN0U2lnbmFsPy5hYm9ydGVkLCB0cnVlKTtcbiAgfSxcbik7XG5cbnRlc3QoXG4gIFwiY29udmVyc2F0aW9uIHJlcGx5IHJldGFpbnMgaXRzIGRlYWRsaW5lIGFmdGVyIHRoZSBmaXJzdCBzdHJlYW1lZCBldmVudFwiLFxuICB7IHRpbWVvdXQ6IDIwMDAgfSxcbiAgYXN5bmMgKGNvbnRleHQpID0+IHtcbiAgICBjb250ZXh0Lm1vY2sudGltZXJzLmVuYWJsZSh7IGFwaXM6IFtcInNldFRpbWVvdXRcIl0gfSk7XG4gICAgbGV0IHJlY2VpdmVTbmFwc2hvdCE6ICgpID0+IHZvaWQ7XG4gICAgY29uc3QgZmlyc3RVcGRhdGUgPSBuZXcgUHJvbWlzZTx2b2lkPigocmVzb2x2ZSkgPT4ge1xuICAgICAgcmVjZWl2ZVNuYXBzaG90ID0gcmVzb2x2ZTtcbiAgICB9KTtcbiAgICBjb25zdCBieXRlcyA9IG5ldyBUZXh0RW5jb2RlcigpLmVuY29kZShcbiAgICAgICdldmVudDogc25hcHNob3RcXG5kYXRhOiB7XCJzdGF0ZVwiOlwiZ2VuZXJhdGluZ1wiLFwidGV4dFwiOlwiXHUwOUFDXHUwOUJFXHUwOTgyXHUwOUIyXHUwOUJFXCJ9XFxuXFxuJyxcbiAgICApO1xuICAgIGNvbnRleHQubW9jay5tZXRob2QoXG4gICAgICBnbG9iYWxUaGlzLFxuICAgICAgXCJmZXRjaFwiLFxuICAgICAgKF91cmw6IHN0cmluZywgb3B0aW9uczogUmVxdWVzdEluaXQpID0+XG4gICAgICAgIFByb21pc2UucmVzb2x2ZShcbiAgICAgICAgICBuZXcgUmVzcG9uc2UoXG4gICAgICAgICAgICBuZXcgUmVhZGFibGVTdHJlYW08VWludDhBcnJheT4oe1xuICAgICAgICAgICAgICBzdGFydChzdHJlYW0pIHtcbiAgICAgICAgICAgICAgICBzdHJlYW0uZW5xdWV1ZShieXRlcyk7XG4gICAgICAgICAgICAgICAgb3B0aW9ucy5zaWduYWw/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgICAgICAgICAgICAgICBcImFib3J0XCIsXG4gICAgICAgICAgICAgICAgICAoKSA9PiBzdHJlYW0uZXJyb3Iob3B0aW9ucy5zaWduYWw/LnJlYXNvbiksXG4gICAgICAgICAgICAgICAgICB7IG9uY2U6IHRydWUgfSxcbiAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfSksXG4gICAgICAgICAgICB7IGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJ0ZXh0L2V2ZW50LXN0cmVhbVwiIH0gfSxcbiAgICAgICAgICApLFxuICAgICAgICApLFxuICAgICk7XG4gICAgY29uc3QgY2xpZW50ID0gbmV3IENvd29ya2VyQ2xpZW50KFwiL2JhY2tlbmRcIiwgYXN5bmMgKCkgPT4gXCJmaXh0dXJlLXRva2VuXCIpO1xuICAgIGNvbnN0IHJlc3VsdCA9IGNsaWVudC5yZXBseVRvQ29udmVyc2F0aW9uTWVzc2FnZVN0cmVhbShcbiAgICAgIFwiMDAwMDAwMDEtMDAwMC00MDAwLTgwMDAtMDAwMDAwMDAwMDAwXCIsXG4gICAgICBcIjAwMDAwMDAyLTAwMDAtNDAwMC04MDAwLTAwMDAwMDAwMDAwMFwiLFxuICAgICAgMSxcbiAgICAgIHJlY2VpdmVTbmFwc2hvdCxcbiAgICApO1xuICAgIGNvbnN0IGV4cGlyZXMgPSBhc3NlcnQucmVqZWN0cyhcbiAgICAgIHJlc3VsdCxcbiAgICAgIChlcnJvcjogdW5rbm93bikgPT5cbiAgICAgICAgZXJyb3IgaW5zdGFuY2VvZiBGZXRjaFRpbWVvdXRFcnJvciAmJiBlcnJvci50aW1lb3V0TXMgPT09IDc1MDAwLFxuICAgICk7XG4gICAgYXdhaXQgZmlyc3RVcGRhdGU7XG4gICAgY29udGV4dC5tb2NrLnRpbWVycy50aWNrKDc1MDAwKTtcbiAgICBhd2FpdCBleHBpcmVzO1xuICB9LFxuKTtcblxudGVzdChcImNvbnZlcnNhdGlvbiByZXBseSBzdHJlYW0gZW5mb3JjZXMgdGhlIDE2IEtCIFVURi04IHJlc3BvbnNlIGxpbWl0XCIsIGFzeW5jICgpID0+IHtcbiAgY29uc3Qgb3JpZ2luYWwgPSBnbG9iYWxUaGlzLmZldGNoO1xuICBjb25zdCBzbmFwc2hvdCA9IHsgc3RhdGU6IFwiZ2VuZXJhdGluZ1wiLCB0ZXh0OiBcIlwiLCBjb250ZXh0X3RydW5jYXRlZDogZmFsc2UgfTtcbiAgY29uc3QgYm9keSA9IFtcbiAgICBcImV2ZW50OiBzbmFwc2hvdFwiLFxuICAgIGBkYXRhOiAke0pTT04uc3RyaW5naWZ5KHNuYXBzaG90KX1gLFxuICAgIFwiXCIsXG4gICAgXCJldmVudDogZGVsdGFcIixcbiAgICBgZGF0YTogJHtKU09OLnN0cmluZ2lmeSh7IGRlbHRhOiBcInhcIi5yZXBlYXQoMTYwMDEpIH0pfWAsXG4gICAgXCJcIixcbiAgICBcIlwiLFxuICBdLmpvaW4oXCJcXG5cIik7XG4gIGdsb2JhbFRoaXMuZmV0Y2ggPSAoYXN5bmMgKCkgPT5cbiAgICBuZXcgUmVzcG9uc2UoYm9keSwge1xuICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcInRleHQvZXZlbnQtc3RyZWFtXCIgfSxcbiAgICB9KSkgYXMgdHlwZW9mIGZldGNoO1xuICB0cnkge1xuICAgIGNvbnN0IGNsaWVudCA9IG5ldyBDb3dvcmtlckNsaWVudChcbiAgICAgIFwiL2JhY2tlbmRcIixcbiAgICAgIGFzeW5jICgpID0+IFwic3RyZWFtLXRlc3QtdG9rZW5cIixcbiAgICApO1xuICAgIGF3YWl0IGFzc2VydC5yZWplY3RzKFxuICAgICAgY2xpZW50LnJlcGx5VG9Db252ZXJzYXRpb25NZXNzYWdlU3RyZWFtKFxuICAgICAgICBcIjAwMDAwMDAxLTAwMDAtNDAwMC04MDAwLTAwMDAwMDAwMDAwMFwiLFxuICAgICAgICBcIjAwMDAwMDAyLTAwMDAtNDAwMC04MDAwLTAwMDAwMDAwMDAwMFwiLFxuICAgICAgICAxLFxuICAgICAgICAoKSA9PiB1bmRlZmluZWQsXG4gICAgICApLFxuICAgICk7XG4gIH0gZmluYWxseSB7XG4gICAgZ2xvYmFsVGhpcy5mZXRjaCA9IG9yaWdpbmFsO1xuICB9XG59KTtcblxudGVzdChcInNvdXJjZSB0ZXh0IGRvY3VtZW50cyByZWplY3QgYSByZXNwb25zZSB3aXRoIGEgbWlzbWF0Y2hlZCBTSEEtMjU2IGRpZ2VzdFwiLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IG9yaWdpbmFsID0gZ2xvYmFsVGhpcy5mZXRjaDtcbiAgY29uc3QgYnl0ZXMgPSBuZXcgVGV4dEVuY29kZXIoKS5lbmNvZGUoXCJ0YW1wZXJlZCBib2R5XCIpO1xuICBnbG9iYWxUaGlzLmZldGNoID0gKGFzeW5jICgpID0+IG5ldyBSZXNwb25zZShieXRlcykpIGFzIHR5cGVvZiBmZXRjaDtcbiAgdHJ5IHtcbiAgICBjb25zdCBjbGllbnQgPSBuZXcgQ293b3JrZXJDbGllbnQoXG4gICAgICBcIi9iYWNrZW5kXCIsXG4gICAgICBhc3luYyAoKSA9PiBcIm93bmVyLWRvY3VtZW50LXRva2VuXCIsXG4gICAgKTtcbiAgICBjb25zdCBkb2N1bWVudCA9IHtcbiAgICAgIGlkOiBcIjAwMDAwMDAwLTAwMDAtNDAwMC04MDAwLTAwMDAwMDAwMDAwMFwiLFxuICAgICAgZmlsZW5hbWU6IFwibm90ZXMudHh0XCIsXG4gICAgICBraW5kOiBcInR4dFwiLFxuICAgICAgc3RhdGU6IFwidXBsb2FkZWRcIixcbiAgICAgIGJ5dGVfc2l6ZTogYnl0ZXMuYnl0ZUxlbmd0aCxcbiAgICAgIHNoYTI1NjogXCIwXCIucmVwZWF0KDY0KSxcbiAgICB9O1xuICAgIGNvbnN0IHJlYWQgPSAoXG4gICAgICBjbGllbnQgYXMgdW5rbm93biBhcyB7XG4gICAgICAgIHJlYWRUZXh0RG9jdW1lbnQ6ICh2YWx1ZTogdHlwZW9mIGRvY3VtZW50KSA9PiBQcm9taXNlPHN0cmluZz47XG4gICAgICB9XG4gICAgKS5yZWFkVGV4dERvY3VtZW50O1xuICAgIGF3YWl0IGFzc2VydC5yZWplY3RzKFxuICAgICAgcmVhZC5jYWxsKGNsaWVudCwgZG9jdW1lbnQpLFxuICAgICAgL2ZhaWxlZCBpdHMgaW50ZWdyaXR5IGNoZWNrL2ksXG4gICAgKTtcbiAgfSBmaW5hbGx5IHtcbiAgICBnbG9iYWxUaGlzLmZldGNoID0gb3JpZ2luYWw7XG4gIH1cbn0pO1xuXG50ZXN0KFwic291cmNlIHRleHQgZG9jdW1lbnRzIGFyZSByZWFkIHRocm91Z2ggdGhlIG93bmVyLWF1dGhlbnRpY2F0ZWQgY29udGVudCByb3V0ZSBhbmQgU0hBLTI1NiBpcyB2ZXJpZmllZFwiLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IG9yaWdpbmFsID0gZ2xvYmFsVGhpcy5mZXRjaDtcbiAgY29uc3Qgc2VlbjogeyB1cmw6IHN0cmluZzsgb3B0aW9ucz86IFJlcXVlc3RJbml0IH1bXSA9IFtdO1xuICBjb25zdCBib2R5ID0gXCJBIHNhdmVkIHdyaXRpbmcgZHJhZnQuIFx1MDlBQ1x1MDlCRVx1MDk4Mlx1MDlCMlx1MDlCRSBcdTA5QjJcdTA5QzdcdTA5OTZcdTA5QkVcdTA5NjRcIjtcbiAgY29uc3QgYnl0ZXMgPSBuZXcgVGV4dEVuY29kZXIoKS5lbmNvZGUoYm9keSk7XG4gIGNvbnN0IHNoYTI1NiA9IGNyZWF0ZUhhc2goXCJzaGEyNTZcIikudXBkYXRlKGJ5dGVzKS5kaWdlc3QoXCJoZXhcIik7XG4gIGNvbnN0IGlkID0gXCIwMDAwMDAwMC0wMDAwLTQwMDAtODAwMC0wMDAwMDAwMDAwMDBcIjtcbiAgZ2xvYmFsVGhpcy5mZXRjaCA9IChhc3luYyAodXJsLCBvcHRpb25zKSA9PiB7XG4gICAgc2Vlbi5wdXNoKHsgdXJsOiBTdHJpbmcodXJsKSwgb3B0aW9ucyB9KTtcbiAgICByZXR1cm4gbmV3IFJlc3BvbnNlKGJ5dGVzLCB7XG4gICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwidGV4dC9wbGFpbjsgY2hhcnNldD11dGYtOFwiIH0sXG4gICAgfSk7XG4gIH0pIGFzIHR5cGVvZiBmZXRjaDtcbiAgdHJ5IHtcbiAgICBjb25zdCBjbGllbnQgPSBuZXcgQ293b3JrZXJDbGllbnQoXG4gICAgICBcIi9iYWNrZW5kXCIsXG4gICAgICBhc3luYyAoKSA9PiBcIm93bmVyLWRvY3VtZW50LXRva2VuXCIsXG4gICAgKTtcbiAgICBjb25zdCBkb2N1bWVudCA9IHtcbiAgICAgIGlkLFxuICAgICAgZmlsZW5hbWU6IFwibm90ZXMudHh0XCIsXG4gICAgICBraW5kOiBcInR4dFwiLFxuICAgICAgc3RhdGU6IFwidXBsb2FkZWRcIixcbiAgICAgIGJ5dGVfc2l6ZTogYnl0ZXMuYnl0ZUxlbmd0aCxcbiAgICAgIHNoYTI1NixcbiAgICB9O1xuICAgIGNvbnN0IHJlYWQgPSAoXG4gICAgICBjbGllbnQgYXMgdW5rbm93biBhcyB7XG4gICAgICAgIHJlYWRUZXh0RG9jdW1lbnQ6ICh2YWx1ZTogdHlwZW9mIGRvY3VtZW50KSA9PiBQcm9taXNlPHN0cmluZz47XG4gICAgICB9XG4gICAgKS5yZWFkVGV4dERvY3VtZW50O1xuICAgIGFzc2VydC5lcXVhbChhd2FpdCByZWFkLmNhbGwoY2xpZW50LCBkb2N1bWVudCksIGJvZHkpO1xuICAgIGFzc2VydC5lcXVhbChzZWVuLmxlbmd0aCwgMSk7XG4gICAgYXNzZXJ0LmVxdWFsKHNlZW5bMF0udXJsLCBgL2JhY2tlbmQvYXBpL3YxL2RvY3VtZW50cy8ke2lkfS9jb250ZW50YCk7XG4gICAgYXNzZXJ0LmVxdWFsKFxuICAgICAgbmV3IEhlYWRlcnMoc2VlblswXS5vcHRpb25zPy5oZWFkZXJzKS5nZXQoXCJBdXRob3JpemF0aW9uXCIpLFxuICAgICAgXCJCZWFyZXIgb3duZXItZG9jdW1lbnQtdG9rZW5cIixcbiAgICApO1xuICAgIGFzc2VydC5lcXVhbChzZWVuWzBdLm9wdGlvbnM/LmNyZWRlbnRpYWxzLCBcIm9taXRcIik7XG4gICAgYXNzZXJ0LmVxdWFsKHNlZW5bMF0ub3B0aW9ucz8ucmVkaXJlY3QsIFwiZXJyb3JcIik7XG4gIH0gZmluYWxseSB7XG4gICAgZ2xvYmFsVGhpcy5mZXRjaCA9IG9yaWdpbmFsO1xuICB9XG59KTtcblxudGVzdChcInRhc2sgYnJpZWYgcHJldmlldyBkaXN0aW5ndWlzaGVzIG9taXR0ZWQgbWVtb3J5IGZyb20gZXhwbGljaXQgZW1wdHkgc2VsZWN0aW9uXCIsIGFzeW5jICgpID0+IHtcbiAgY29uc3Qgb3JpZ2luYWwgPSBnbG9iYWxUaGlzLmZldGNoO1xuICBjb25zdCBib2RpZXM6IFJlY29yZDxzdHJpbmcsIHVua25vd24+W10gPSBbXTtcbiAgY29uc3QgY29udmVyc2F0aW9uID0gXCJhYWFhYWFhYS1hYWFhLTRhYWEtOGFhYS1hYWFhYWFhYWFhYWFcIjtcbiAgY29uc3QgbWVzc2FnZSA9IFwiYmJiYmJiYmItYmJiYi00YmJiLThiYmItYmJiYmJiYmJiYmJiXCI7XG4gIGdsb2JhbFRoaXMuZmV0Y2ggPSAoYXN5bmMgKF91cmwsIG9wdGlvbnMpID0+IHtcbiAgICBib2RpZXMucHVzaChKU09OLnBhcnNlKFN0cmluZyhvcHRpb25zPy5ib2R5KSkgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pO1xuICAgIHJldHVybiBuZXcgUmVzcG9uc2UoXG4gICAgICBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgIHN0YXRlOiBcInJlYWR5XCIsXG4gICAgICAgIGJyaWVmOiBudWxsLFxuICAgICAgICBjYW5vbmljYWxfZGlnZXN0OiBcImFcIi5yZXBlYXQoNjQpLFxuICAgICAgfSksXG4gICAgICB7XG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSkgYXMgdHlwZW9mIGZldGNoO1xuICB0cnkge1xuICAgIGNvbnN0IGNsaWVudCA9IG5ldyBDb3dvcmtlckNsaWVudChcbiAgICAgIFwiL2JhY2tlbmRcIixcbiAgICAgIGFzeW5jICgpID0+IFwiZGF5NS10ZXN0LXRva2VuXCIsXG4gICAgKTtcbiAgICBjb25zdCBicmllZiA9IHtcbiAgICAgIG9iamVjdGl2ZTogXCJDcmVhdGUgdGhlIEJhbmdsYSByZXBvcnRcIixcbiAgICAgIGNvbnN0cmFpbnRzOiBbXSxcbiAgICAgIGRlbGl2ZXJhYmxlczogW1wiUmVwb3J0XCJdLFxuICAgICAgc291cmNlX2lkczogW10sXG4gICAgICBvdXRwdXRfbGFuZ3VhZ2U6IFwiYm5cIixcbiAgICB9O1xuICAgIGNvbnN0IHBpbiA9IHtcbiAgICAgIGZhY3RfaWQ6IFwiY2NjY2NjY2MtY2NjYy00Y2NjLThjY2MtY2NjY2NjY2NjY2NjXCIsXG4gICAgICBleHBlY3RlZF92ZXJzaW9uOiAzLFxuICAgIH07XG4gICAgYXdhaXQgY2xpZW50LnByZXZpZXdDb252ZXJzYXRpb25UYXNrQnJpZWYoXG4gICAgICBjb252ZXJzYXRpb24sXG4gICAgICBtZXNzYWdlLFxuICAgICAgMSxcbiAgICAgIGJyaWVmLFxuICAgICAgbnVsbCxcbiAgICAgIFtwaW5dLFxuICAgICk7XG4gICAgYXdhaXQgY2xpZW50LnByZXZpZXdDb252ZXJzYXRpb25UYXNrQnJpZWYoXG4gICAgICBjb252ZXJzYXRpb24sXG4gICAgICBtZXNzYWdlLFxuICAgICAgMSxcbiAgICAgIGJyaWVmLFxuICAgICAgbnVsbCxcbiAgICAgIFtdLFxuICAgICk7XG4gICAgYXdhaXQgY2xpZW50LnByZXZpZXdDb252ZXJzYXRpb25UYXNrQnJpZWYoY29udmVyc2F0aW9uLCBtZXNzYWdlLCAxLCBicmllZik7XG4gICAgYXNzZXJ0LmRlZXBFcXVhbChib2RpZXNbMF0ubWVtb3J5X3BpbnMsIFtwaW5dKTtcbiAgICBhc3NlcnQuZGVlcEVxdWFsKGJvZGllc1sxXS5tZW1vcnlfcGlucywgW10pO1xuICAgIGFzc2VydC5lcXVhbChPYmplY3QuaGFzT3duKGJvZGllc1syXSwgXCJtZW1vcnlfcGluc1wiKSwgZmFsc2UpO1xuICB9IGZpbmFsbHkge1xuICAgIGdsb2JhbFRoaXMuZmV0Y2ggPSBvcmlnaW5hbDtcbiAgfVxufSk7XG5cbnRlc3QoXCJ0YXNrIGRpc3BhdGNoIGJpbmRzIGV4YWN0IG1lbW9yeSB2ZXJzaW9ucywgaW5jbHVkaW5nIGFuIGV4cGxpY2l0IGVtcHR5IHNlbGVjdGlvblwiLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IG9yaWdpbmFsID0gZ2xvYmFsVGhpcy5mZXRjaDtcbiAgY29uc3QgYm9kaWVzOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPltdID0gW107XG4gIGNvbnN0IGNvbnZlcnNhdGlvbiA9IFwiYWFhYWFhYWEtYWFhYS00YWFhLThhYWEtYWFhYWFhYWFhYWFhXCI7XG4gIGNvbnN0IG1lc3NhZ2UgPSBcImJiYmJiYmJiLWJiYmItNGJiYi04YmJiLWJiYmJiYmJiYmJiYlwiO1xuICBnbG9iYWxUaGlzLmZldGNoID0gKGFzeW5jIChfdXJsLCBvcHRpb25zKSA9PiB7XG4gICAgYm9kaWVzLnB1c2goSlNPTi5wYXJzZShTdHJpbmcob3B0aW9ucz8uYm9keSkpIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KTtcbiAgICByZXR1cm4gbmV3IFJlc3BvbnNlKFxuICAgICAgSlNPTi5zdHJpbmdpZnkoeyBydW5faWQ6IFwicnVuXCIsIHN0YXRlOiBcInF1ZXVlZFwiLCByZXBsYXllZDogZmFsc2UgfSksXG4gICAgICB7XG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSkgYXMgdHlwZW9mIGZldGNoO1xuICB0cnkge1xuICAgIGNvbnN0IGNsaWVudCA9IG5ldyBDb3dvcmtlckNsaWVudChcbiAgICAgIFwiL2JhY2tlbmRcIixcbiAgICAgIGFzeW5jICgpID0+IFwiZGF5NS10ZXN0LXRva2VuXCIsXG4gICAgKTtcbiAgICBjb25zdCBwaW4gPSB7XG4gICAgICBmYWN0X2lkOiBcImNjY2NjY2NjLWNjY2MtNGNjYy04Y2NjLWNjY2NjY2NjY2NjY1wiLFxuICAgICAgZXhwZWN0ZWRfdmVyc2lvbjogMyxcbiAgICB9O1xuICAgIGF3YWl0IGNsaWVudC5kaXNwYXRjaENvbnZlcnNhdGlvbk1lc3NhZ2UoY29udmVyc2F0aW9uLCBtZXNzYWdlLCAxLCBudWxsLCBbXG4gICAgICBwaW4sXG4gICAgXSk7XG4gICAgYXdhaXQgY2xpZW50LmRpc3BhdGNoQ29udmVyc2F0aW9uTWVzc2FnZShcbiAgICAgIGNvbnZlcnNhdGlvbixcbiAgICAgIG1lc3NhZ2UsXG4gICAgICAxLFxuICAgICAgbnVsbCxcbiAgICAgIFtdLFxuICAgICk7XG4gICAgYXdhaXQgY2xpZW50LmRpc3BhdGNoQ29udmVyc2F0aW9uTWVzc2FnZShjb252ZXJzYXRpb24sIG1lc3NhZ2UsIDEpO1xuICAgIGFzc2VydC5kZWVwRXF1YWwoYm9kaWVzWzBdLm1lbW9yeV9waW5zLCBbcGluXSk7XG4gICAgYXNzZXJ0LmRlZXBFcXVhbChib2RpZXNbMV0ubWVtb3J5X3BpbnMsIFtdKTtcbiAgICBhc3NlcnQuZXF1YWwoT2JqZWN0Lmhhc093bihib2RpZXNbMl0sIFwibWVtb3J5X3BpbnNcIiksIGZhbHNlKTtcbiAgfSBmaW5hbGx5IHtcbiAgICBnbG9iYWxUaGlzLmZldGNoID0gb3JpZ2luYWw7XG4gIH1cbn0pO1xuIiwgImV4cG9ydCBjb25zdCBERUZBVUxUX1JFUVVFU1RfVElNRU9VVF9NUyA9IDE1MDAwO1xuZXhwb3J0IGNvbnN0IEhFQUxUSF9SRVFVRVNUX1RJTUVPVVRfTVMgPSAyMDAwMDtcbmV4cG9ydCBjb25zdCBHUkFNTUFSX0NIRUNLX1RJTUVPVVRfTVMgPSAzMDAwMDtcbmV4cG9ydCBjb25zdCBBSV9SRVZJRVdfVElNRU9VVF9NUyA9IDYwMDAwO1xuXG5leHBvcnQgY2xhc3MgRmV0Y2hUaW1lb3V0RXJyb3IgZXh0ZW5kcyBFcnJvciB7XG4gIHJlYWRvbmx5IGZyaWVuZGx5ID0gdHJ1ZTtcbiAgcmVhZG9ubHkgdGltZW91dE1zOiBudW1iZXI7XG5cbiAgY29uc3RydWN0b3IodGltZW91dE1zOiBudW1iZXIpIHtcbiAgICBzdXBlcihcIlJlcXVlc3QgdGltZWQgb3V0LiBQbGVhc2UgdHJ5IGFnYWluIG9yIGNoZWNrIGJhY2tlbmQgZGVwbG95bWVudC5cIik7XG4gICAgdGhpcy5uYW1lID0gXCJGZXRjaFRpbWVvdXRFcnJvclwiO1xuICAgIHRoaXMudGltZW91dE1zID0gdGltZW91dE1zO1xuICB9XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBmZXRjaFdpdGhUaW1lb3V0KFxuICB1cmw6IHN0cmluZyxcbiAgb3B0aW9uczogUmVxdWVzdEluaXQgPSB7fSxcbiAgdGltZW91dE1zID0gREVGQVVMVF9SRVFVRVNUX1RJTUVPVVRfTVMsXG4pOiBQcm9taXNlPFJlc3BvbnNlPiB7XG4gIHJldHVybiBjb25zdW1lUmVzcG9uc2VXaXRoVGltZW91dChcbiAgICB1cmwsXG4gICAgb3B0aW9ucyxcbiAgICB0aW1lb3V0TXMsXG4gICAgYXN5bmMgKHJlc3BvbnNlKSA9PiB7XG4gICAgICAvLyBCdWZmZXJlZCBjYWxsZXJzIG5lZWQgdGhlIGRlYWRsaW5lIHRvIGNvdmVyIHRoZSB3aG9sZSBib2R5IGFuZCBzdGlsbFxuICAgICAgLy8gZXhwZWN0IHRoZSBvcmlnaW5hbCByZXNwb25zZSB0byBiZSBhdmFpbGFibGUgZm9yIHRoZWlyIG93biBkZWNvZGluZy5cbiAgICAgIGF3YWl0IHJlc3BvbnNlLmNsb25lKCkuYXJyYXlCdWZmZXIoKTtcbiAgICAgIHJldHVybiByZXNwb25zZTtcbiAgICB9LFxuICApO1xufVxuXG4vKiogS2VlcHMgdGhlIGRlYWRsaW5lIGFjdGl2ZSB3aGlsZSBhIGNhbGxlciBjb25zdW1lcyB0aGUgcmVzcG9uc2UuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gY29uc3VtZVJlc3BvbnNlV2l0aFRpbWVvdXQ8VD4oXG4gIHVybDogc3RyaW5nLFxuICBvcHRpb25zOiBSZXF1ZXN0SW5pdCxcbiAgdGltZW91dE1zOiBudW1iZXIsXG4gIGNvbnN1bWU6IChyZXNwb25zZTogUmVzcG9uc2UsIHNpZ25hbDogQWJvcnRTaWduYWwpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgY29uc3QgdGltZW91dENvbnRyb2xsZXIgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHRpbWVvdXRJZCA9IGdsb2JhbFRoaXMuc2V0VGltZW91dChcbiAgICAoKSA9PiB0aW1lb3V0Q29udHJvbGxlci5hYm9ydCgpLFxuICAgIHRpbWVvdXRNcyxcbiAgKTtcbiAgY29uc3QgdXBzdHJlYW1TaWduYWwgPSBvcHRpb25zLnNpZ25hbDtcblxuICBpZiAodXBzdHJlYW1TaWduYWw/LmFib3J0ZWQpIHtcbiAgICBnbG9iYWxUaGlzLmNsZWFyVGltZW91dCh0aW1lb3V0SWQpO1xuICAgIHRocm93IG5ldyBET01FeGNlcHRpb24oXCJUaGUgb3BlcmF0aW9uIHdhcyBhYm9ydGVkLlwiLCBcIkFib3J0RXJyb3JcIik7XG4gIH1cblxuICBjb25zdCBhYm9ydEZyb21VcHN0cmVhbSA9ICgpID0+IHRpbWVvdXRDb250cm9sbGVyLmFib3J0KCk7XG4gIHVwc3RyZWFtU2lnbmFsPy5hZGRFdmVudExpc3RlbmVyKFwiYWJvcnRcIiwgYWJvcnRGcm9tVXBzdHJlYW0sIHsgb25jZTogdHJ1ZSB9KTtcblxuICB0cnkge1xuICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2godXJsLCB7XG4gICAgICAuLi5vcHRpb25zLFxuICAgICAgc2lnbmFsOiB0aW1lb3V0Q29udHJvbGxlci5zaWduYWwsXG4gICAgfSk7XG4gICAgcmV0dXJuIGF3YWl0IGNvbnN1bWUocmVzcG9uc2UsIHRpbWVvdXRDb250cm9sbGVyLnNpZ25hbCk7XG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgaWYgKHRpbWVvdXRDb250cm9sbGVyLnNpZ25hbC5hYm9ydGVkICYmICF1cHN0cmVhbVNpZ25hbD8uYWJvcnRlZCkge1xuICAgICAgdGhyb3cgbmV3IEZldGNoVGltZW91dEVycm9yKHRpbWVvdXRNcyk7XG4gICAgfVxuICAgIHRocm93IGVycm9yO1xuICB9IGZpbmFsbHkge1xuICAgIGdsb2JhbFRoaXMuY2xlYXJUaW1lb3V0KHRpbWVvdXRJZCk7XG4gICAgdXBzdHJlYW1TaWduYWw/LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJhYm9ydFwiLCBhYm9ydEZyb21VcHN0cmVhbSk7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBjb25zdW1lUmVzcG9uc2VXaXRoVGltZW91dCwgZmV0Y2hXaXRoVGltZW91dCB9IGZyb20gXCJAcnVraC9odHRwXCI7XG5cbmV4cG9ydCBjb25zdCB0cmFuc3BvcnRLZXkgPSBTeW1ib2woXCJDb3dvcmtlciBBUEkgdHJhbnNwb3J0XCIpO1xuZXhwb3J0IHR5cGUgRW5kcG9pbnRDb250ZXh0ID0geyByZWFkb25seSBbdHJhbnNwb3J0S2V5XTogV29ya3NwYWNlVHJhbnNwb3J0IH07XG5cbmV4cG9ydCBjbGFzcyBXb3Jrc3BhY2VFcnJvciBleHRlbmRzIEVycm9yIHtcbiAgY29uc3RydWN0b3IoXG4gICAgbWVzc2FnZTogc3RyaW5nLFxuICAgIHJlYWRvbmx5IHN0YXR1cyA9IDAsXG4gICAgcmVhZG9ubHkgY29kZT86IHN0cmluZyxcbiAgKSB7XG4gICAgc3VwZXIobWVzc2FnZSk7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRydXN0ZWRCYXNlKGJhc2U6IHN0cmluZyk6IHN0cmluZyB7XG4gIGlmIChiYXNlID09PSBcIlwiIHx8IGJhc2UgPT09IFwiL2JhY2tlbmRcIikgcmV0dXJuIGJhc2U7XG4gIGNvbnN0IHZhbHVlID0gbmV3IFVSTChiYXNlKTtcbiAgaWYgKFxuICAgICh2YWx1ZS5wcm90b2NvbCAhPT0gXCJodHRwczpcIiAmJlxuICAgICAgIShcbiAgICAgICAgdmFsdWUucHJvdG9jb2wgPT09IFwiaHR0cDpcIiAmJlxuICAgICAgICBbXCJsb2NhbGhvc3RcIiwgXCIxMjcuMC4wLjFcIiwgXCJbOjoxXVwiXS5pbmNsdWRlcyh2YWx1ZS5ob3N0bmFtZSlcbiAgICAgICkpIHx8XG4gICAgdmFsdWUudXNlcm5hbWUgfHxcbiAgICB2YWx1ZS5wYXNzd29yZCB8fFxuICAgIHZhbHVlLnNlYXJjaCB8fFxuICAgIHZhbHVlLmhhc2hcbiAgKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFwiV29ya3NwYWNlIEFQSSBtdXN0IHVzZSBhIGNvbmZpZ3VyZWQgSFRUUFMgb3JpZ2luLlwiKTtcbiAgfVxuICByZXR1cm4gdmFsdWUuaHJlZi5yZXBsYWNlKC9cXC8kLywgXCJcIik7XG59XG5cbmV4cG9ydCBjbGFzcyBXb3Jrc3BhY2VUcmFuc3BvcnQge1xuICBwcml2YXRlIHJlYWRvbmx5IGJhc2U6IHN0cmluZztcblxuICBjb25zdHJ1Y3RvcihcbiAgICBiYXNlOiBzdHJpbmcsXG4gICAgcHJpdmF0ZSByZWFkb25seSBnZXRUb2tlbjogKCkgPT4gUHJvbWlzZTxzdHJpbmcgfCBudWxsPixcbiAgKSB7XG4gICAgLy8gQnVpbGQgY29uZmlndXJhdGlvbiBvbmx5LiBOZXZlciB1c2UgdGhlIHdyaXRpbmcgZWRpdG9yJ3MgbG9jYWxTdG9yYWdlXG4gICAgLy8gQVBJIG92ZXJyaWRlIGZvciBhdXRoZW50aWNhdGVkIHdvcmtzcGFjZSB0cmFmZmljLlxuICAgIHRoaXMuYmFzZSA9IHRydXN0ZWRCYXNlKGJhc2UpO1xuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBoZWFkZXJzKGV4dHJhPzogSGVhZGVyc0luaXQpIHtcbiAgICBjb25zdCB0b2tlbiA9IGF3YWl0IHRoaXMuZ2V0VG9rZW4oKTtcbiAgICBpZiAoIXRva2VuKVxuICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFwiUGxlYXNlIHNpZ24gaW4gYWdhaW4gdG8gY29udGludWUuXCIsIDQwMSk7XG4gICAgY29uc3QgaGVhZGVycyA9IG5ldyBIZWFkZXJzKGV4dHJhKTtcbiAgICBoZWFkZXJzLnNldChcIkF1dGhvcml6YXRpb25cIiwgXCJCZWFyZXIgXCIgKyB0b2tlbik7XG4gICAgcmV0dXJuIGhlYWRlcnM7XG4gIH1cblxuICBhc3luYyByZXF1ZXN0KHBhdGg6IHN0cmluZywgb3B0aW9uczogUmVxdWVzdEluaXQpIHtcbiAgICBpZiAoXG4gICAgICAhcGF0aC5zdGFydHNXaXRoKFwiL2FwaS92MS9cIikgfHxcbiAgICAgIHBhdGguaW5jbHVkZXMoXCIuLlwiKSB8fFxuICAgICAgcGF0aC5pbmNsdWRlcyhcIlxcXFxcIilcbiAgICApXG4gICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXCJJbnZhbGlkIHdvcmtzcGFjZSByb3V0ZS5cIik7XG4gICAgcmV0dXJuIHtcbiAgICAgIHVybDogdGhpcy5iYXNlICsgcGF0aCxcbiAgICAgIG9wdGlvbnM6IHtcbiAgICAgICAgLi4ub3B0aW9ucyxcbiAgICAgICAgaGVhZGVyczogYXdhaXQgdGhpcy5oZWFkZXJzKG9wdGlvbnMuaGVhZGVycyksXG4gICAgICAgIGNyZWRlbnRpYWxzOiBcIm9taXRcIixcbiAgICAgICAgcmVkaXJlY3Q6IFwiZXJyb3JcIixcbiAgICAgICAgY2FjaGU6IFwibm8tc3RvcmVcIixcbiAgICAgIH0gc2F0aXNmaWVzIFJlcXVlc3RJbml0LFxuICAgIH07XG4gIH1cblxuICBhc3luYyByZXNwb25zZShwYXRoOiBzdHJpbmcsIG9wdGlvbnM6IFJlcXVlc3RJbml0ID0ge30sIHRpbWVvdXQgPSAyMDAwMCkge1xuICAgIGNvbnN0IHJlcXVlc3QgPSBhd2FpdCB0aGlzLnJlcXVlc3QocGF0aCwgb3B0aW9ucyk7XG4gICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBmZXRjaFdpdGhUaW1lb3V0KFxuICAgICAgcmVxdWVzdC51cmwsXG4gICAgICByZXF1ZXN0Lm9wdGlvbnMsXG4gICAgICB0aW1lb3V0LFxuICAgICk7XG4gICAgYXdhaXQgYXNzZXJ0U3VjY2Vzc2Z1bFJlc3BvbnNlKHJlc3BvbnNlKTtcbiAgICByZXR1cm4gcmVzcG9uc2U7XG4gIH1cblxuICBhc3luYyBqc29uPFQ+KHBhdGg6IHN0cmluZywgb3B0aW9uczogUmVxdWVzdEluaXQgPSB7fSk6IFByb21pc2U8VD4ge1xuICAgIHJldHVybiAoYXdhaXQgdGhpcy5yZXNwb25zZShwYXRoLCBvcHRpb25zKSkuanNvbigpIGFzIFByb21pc2U8VD47XG4gIH1cblxuICBhc3luYyBzdHJlYW08VD4oXG4gICAgcGF0aDogc3RyaW5nLFxuICAgIG9wdGlvbnM6IFJlcXVlc3RJbml0LFxuICAgIHRpbWVvdXQ6IG51bWJlcixcbiAgICBjb25zdW1lOiAocmVzcG9uc2U6IFJlc3BvbnNlLCBzaWduYWw6IEFib3J0U2lnbmFsKSA9PiBQcm9taXNlPFQ+LFxuICApOiBQcm9taXNlPFQ+IHtcbiAgICBjb25zdCByZXF1ZXN0ID0gYXdhaXQgdGhpcy5yZXF1ZXN0KHBhdGgsIG9wdGlvbnMpO1xuICAgIHJldHVybiBjb25zdW1lUmVzcG9uc2VXaXRoVGltZW91dChcbiAgICAgIHJlcXVlc3QudXJsLFxuICAgICAgcmVxdWVzdC5vcHRpb25zLFxuICAgICAgdGltZW91dCxcbiAgICAgIGFzeW5jIChyZXNwb25zZSwgc2lnbmFsKSA9PiB7XG4gICAgICAgIGF3YWl0IGFzc2VydFN1Y2Nlc3NmdWxSZXNwb25zZShyZXNwb25zZSwgc2lnbmFsKTtcbiAgICAgICAgcmV0dXJuIGNvbnN1bWUocmVzcG9uc2UsIHNpZ25hbCk7XG4gICAgICB9LFxuICAgICk7XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gYXNzZXJ0U3VjY2Vzc2Z1bFJlc3BvbnNlKFxuICByZXNwb25zZTogUmVzcG9uc2UsXG4gIHNpZ25hbD86IEFib3J0U2lnbmFsLFxuKSB7XG4gIGlmIChyZXNwb25zZS5vaykgcmV0dXJuO1xuICBjb25zdCBib2R5ID0gYXdhaXQgcmVzcG9uc2UuanNvbigpLmNhdGNoKCgpID0+IG51bGwpO1xuICBzaWduYWw/LnRocm93SWZBYm9ydGVkKCk7XG4gIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcbiAgICB0eXBlb2YgYm9keT8uZXJyb3I/Lm1lc3NhZ2UgPT09IFwic3RyaW5nXCJcbiAgICAgID8gYm9keS5lcnJvci5tZXNzYWdlXG4gICAgICA6IFwiWW91ciB3b3Jrc3BhY2UgY291bGQgbm90IGJlIHJlYWNoZWQuIFBsZWFzZSB0cnkgYWdhaW4uXCIsXG4gICAgcmVzcG9uc2Uuc3RhdHVzLFxuICAgIHR5cGVvZiBib2R5Py5lcnJvcj8uY29kZSA9PT0gXCJzdHJpbmdcIiA/IGJvZHkuZXJyb3IuY29kZSA6IHVuZGVmaW5lZCxcbiAgKTtcbn1cbiIsICJpbXBvcnQgeyB0cmFuc3BvcnRLZXksIHR5cGUgRW5kcG9pbnRDb250ZXh0IH0gZnJvbSBcIi4uL3RyYW5zcG9ydFwiO1xuaW1wb3J0IHR5cGUgeyBXb3JrU2tpbGwsIFdvcmtzcGFjZSB9IGZyb20gXCIuLi93b3JrLXR5cGVzXCI7XG5pbXBvcnQgdHlwZSB7IFdvcmtzcGFjZU1hbmlmZXN0IH0gZnJvbSBcIi4uL2NvbnZlcnNhdGlvbi10eXBlc1wiO1xuXG5leHBvcnQgY29uc3Qgd29ya3NwYWNlRW5kcG9pbnRzID0ge1xuICBydW50aW1lTWFuaWZlc3Qoc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgY2FwYWJpbGl0aWVzOiB7XG4gICAgICAgIGNvbnZlcnNhdGlvbl9yZXBsaWVzPzogYm9vbGVhbjtcbiAgICAgICAgZ3JvdW5kZWRfY29udmVyc2F0aW9uX3JlcGxpZXM/OiBib29sZWFuO1xuICAgICAgICBwcm9qZWN0cz86IGJvb2xlYW47XG4gICAgICAgIGZseV9naXRodWI/OiBib29sZWFuO1xuICAgICAgfTtcbiAgICB9PihcIi9hcGkvdjEvcnVudGltZS1tYW5pZmVzdFwiLCB7IHNpZ25hbCB9KTtcbiAgfSxcblxuICB3b3Jrc3BhY2VNYW5pZmVzdChzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxXb3Jrc3BhY2VNYW5pZmVzdD4oXG4gICAgICBcIi9hcGkvdjEvd29ya3NwYWNlLW1hbmlmZXN0XCIsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gIH0sXG5cbiAgc2F2ZVByZWZlcmVuY2VzKHZhbHVlOiB7XG4gICAgbGFuZ3VhZ2U6IHN0cmluZztcbiAgICB3cml0aW5nX2dvYWw6IHN0cmluZztcbiAgICB0b25lX2dvYWw6IHN0cmluZztcbiAgICBwZXJzb25hbF9kaWN0aW9uYXJ5OiBzdHJpbmdbXTtcbiAgfSkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICBsYW5ndWFnZTogc3RyaW5nO1xuICAgICAgd3JpdGluZ19nb2FsOiBzdHJpbmc7XG4gICAgICB0b25lX2dvYWw6IHN0cmluZztcbiAgICAgIHBlcnNvbmFsX2RpY3Rpb25hcnk6IHN0cmluZ1tdO1xuICAgIH0+KFwiL2FwaS92MS9wcmVmZXJlbmNlc1wiLCB7XG4gICAgICBtZXRob2Q6IFwiUFVUXCIsXG4gICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh2YWx1ZSksXG4gICAgfSk7XG4gIH0sXG5cbiAgbWUoc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248V29ya3NwYWNlPihcIi9hcGkvdjEvbWVcIiwgeyBzaWduYWwgfSk7XG4gIH0sXG5cbiAgc2tpbGxzKHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIHNraWxsczogV29ya1NraWxsW107XG4gICAgICB1cGxvYWRfZm9ybWF0cz86IHN0cmluZ1tdO1xuICAgIH0+KFwiL2FwaS92MS9za2lsbHNcIiwgeyBzaWduYWwgfSk7XG4gIH0sXG59IHNhdGlzZmllcyBUaGlzVHlwZTxFbmRwb2ludENvbnRleHQ+O1xuIiwgImltcG9ydCB7IFdvcmtzcGFjZUVycm9yIH0gZnJvbSBcIi4uL3RyYW5zcG9ydFwiO1xuaW1wb3J0IHR5cGUgeyBBc3Npc3RhbnRSZXBseSB9IGZyb20gXCIuLi9jb252ZXJzYXRpb24tdHlwZXNcIjtcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHJlYWRDb252ZXJzYXRpb25SZXBseShcbiAgcmVzcG9uc2U6IFJlc3BvbnNlLFxuICBvblVwZGF0ZTogKHJlcGx5OiBBc3Npc3RhbnRSZXBseSkgPT4gdm9pZCxcbiAgc2lnbmFsOiBBYm9ydFNpZ25hbCxcbik6IFByb21pc2U8QXNzaXN0YW50UmVwbHk+IHtcbiAgc2lnbmFsLnRocm93SWZBYm9ydGVkKCk7XG4gIGlmIChcbiAgICAhcmVzcG9uc2UuaGVhZGVyc1xuICAgICAgLmdldChcImNvbnRlbnQtdHlwZVwiKVxuICAgICAgPy50b0xvd2VyQ2FzZSgpXG4gICAgICAuaW5jbHVkZXMoXCJ0ZXh0L2V2ZW50LXN0cmVhbVwiKSB8fFxuICAgICFyZXNwb25zZS5ib2R5XG4gICkge1xuICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcbiAgICAgIFwiVGhlIEFJIHJlcGx5IHN0cmVhbSBpcyB1bmF2YWlsYWJsZS4gQ2hlY2sgdGhlIHJlcGx5IGFnYWluLlwiLFxuICAgICk7XG4gIH1cbiAgY29uc3QgcmVhZGVyID0gcmVzcG9uc2UuYm9keS5nZXRSZWFkZXIoKTtcbiAgY29uc3QgZGVjb2RlciA9IG5ldyBUZXh0RGVjb2RlcigpO1xuICBsZXQgYnVmZmVyID0gXCJcIjtcbiAgbGV0IGN1cnJlbnQ6IEFzc2lzdGFudFJlcGx5IHwgbnVsbCA9IG51bGw7XG4gIGxldCBmaW5hbDogQXNzaXN0YW50UmVwbHkgfCBudWxsID0gbnVsbDtcbiAgbGV0IHJlcGx5Qnl0ZXMgPSAwO1xuXG4gIGNvbnN0IHByb2Nlc3NGcmFtZSA9IChmcmFtZTogc3RyaW5nKSA9PiB7XG4gICAgbGV0IGV2ZW50ID0gXCJtZXNzYWdlXCI7XG4gICAgY29uc3QgZGF0YTogc3RyaW5nW10gPSBbXTtcbiAgICBmb3IgKGNvbnN0IGxpbmUgb2YgZnJhbWUuc3BsaXQoXCJcXG5cIikpIHtcbiAgICAgIGlmIChsaW5lLnN0YXJ0c1dpdGgoXCI6XCIpKSBjb250aW51ZTtcbiAgICAgIGlmIChsaW5lLnN0YXJ0c1dpdGgoXCJldmVudDpcIikpIGV2ZW50ID0gbGluZS5zbGljZSg2KS50cmltKCk7XG4gICAgICBlbHNlIGlmIChsaW5lLnN0YXJ0c1dpdGgoXCJkYXRhOlwiKSlcbiAgICAgICAgZGF0YS5wdXNoKGxpbmUuc2xpY2UoNSkucmVwbGFjZSgvXiAvLCBcIlwiKSk7XG4gICAgfVxuICAgIGlmICghZGF0YS5sZW5ndGggfHwgZXZlbnQgPT09IFwia2VlcGFsaXZlXCIpIHJldHVybjtcbiAgICBsZXQgdmFsdWU6IHVua25vd247XG4gICAgdHJ5IHtcbiAgICAgIHZhbHVlID0gSlNPTi5wYXJzZShkYXRhLmpvaW4oXCJcXG5cIikpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFxuICAgICAgICBcIlRoZSBBSSByZXBseSBzdHJlYW0gY29udGFpbmVkIGFuIGludmFsaWQgZXZlbnQuXCIsXG4gICAgICApO1xuICAgIH1cblxuICAgIGlmIChldmVudCA9PT0gXCJzbmFwc2hvdFwiIHx8IGV2ZW50ID09PSBcImZpbmFsXCIpIHtcbiAgICAgIGlmICghdmFsdWUgfHwgdHlwZW9mIHZhbHVlICE9PSBcIm9iamVjdFwiKVxuICAgICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICAgICAgXCJUaGUgQUkgcmVwbHkgc3RyZWFtIGNvbnRhaW5lZCBhbiBpbnZhbGlkIHJlcGx5LlwiLFxuICAgICAgICApO1xuICAgICAgY29uc3QgcmVwbHkgPSB2YWx1ZSBhcyBBc3Npc3RhbnRSZXBseTtcbiAgICAgIGlmIChcbiAgICAgICAgIVtcImdlbmVyYXRpbmdcIiwgXCJjb21wbGV0ZWRcIiwgXCJmYWlsZWRcIiwgXCJpbnRlcnJ1cHRlZFwiXS5pbmNsdWRlcyhcbiAgICAgICAgICByZXBseS5zdGF0ZSxcbiAgICAgICAgKSB8fFxuICAgICAgICB0eXBlb2YgcmVwbHkudGV4dCAhPT0gXCJzdHJpbmdcIiB8fFxuICAgICAgICAocmVwbHkuZXJyb3IgIT09IHVuZGVmaW5lZCAmJlxuICAgICAgICAgIHJlcGx5LmVycm9yICE9PSBudWxsICYmXG4gICAgICAgICAgdHlwZW9mIHJlcGx5LmVycm9yICE9PSBcInN0cmluZ1wiKVxuICAgICAgKSB7XG4gICAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcbiAgICAgICAgICBcIlRoZSBBSSByZXBseSBzdHJlYW0gY29udGFpbmVkIGFuIGludmFsaWQgcmVwbHkuXCIsXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgICBpZiAoXG4gICAgICAgIHJlcGx5LnNvdXJjZXMgIT09IHVuZGVmaW5lZCAmJlxuICAgICAgICAoIUFycmF5LmlzQXJyYXkocmVwbHkuc291cmNlcykgfHxcbiAgICAgICAgICByZXBseS5zb3VyY2VzLmxlbmd0aCA+IDUgfHxcbiAgICAgICAgICByZXBseS5zb3VyY2VzLnNvbWUoXG4gICAgICAgICAgICAoc291cmNlKSA9PlxuICAgICAgICAgICAgICAhc291cmNlIHx8XG4gICAgICAgICAgICAgIHR5cGVvZiBzb3VyY2UgIT09IFwib2JqZWN0XCIgfHxcbiAgICAgICAgICAgICAgIS9ec3JjLVsxLTVdJC8udGVzdChzb3VyY2Uuc291cmNlX2lkKSB8fFxuICAgICAgICAgICAgICB0eXBlb2Ygc291cmNlLmxhYmVsICE9PSBcInN0cmluZ1wiIHx8XG4gICAgICAgICAgICAgIHNvdXJjZS5sYWJlbC5sZW5ndGggPiAxNjAgfHxcbiAgICAgICAgICAgICAgIVtcImRvY3VtZW50X3ZlcnNpb25cIiwgXCJhcnRpZmFjdFwiXS5pbmNsdWRlcyhzb3VyY2UucmVzb3VyY2VfdHlwZSksXG4gICAgICAgICAgKSB8fFxuICAgICAgICAgIG5ldyBTZXQocmVwbHkuc291cmNlcy5tYXAoKHNvdXJjZSkgPT4gc291cmNlLnNvdXJjZV9pZCkpLnNpemUgIT09XG4gICAgICAgICAgICByZXBseS5zb3VyY2VzLmxlbmd0aClcbiAgICAgIClcbiAgICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFxuICAgICAgICAgIFwiVGhlIEFJIHJlcGx5IGNvbnRhaW5zIGludmFsaWQgc291cmNlIHJlZmVyZW5jZXMuXCIsXG4gICAgICAgICk7XG4gICAgICByZXBseUJ5dGVzID0gbmV3IFRleHRFbmNvZGVyKCkuZW5jb2RlKHJlcGx5LnRleHQpLmxlbmd0aDtcbiAgICAgIGlmIChyZXBseUJ5dGVzID4gMTYwMDApXG4gICAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcIlRoZSBBSSByZXBseSBleGNlZWRlZCB0aGUgYWxsb3dlZCBzaXplLlwiKTtcbiAgICAgIGlmIChldmVudCA9PT0gXCJmaW5hbFwiICYmIHJlcGx5LnN0YXRlID09PSBcImdlbmVyYXRpbmdcIikge1xuICAgICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICAgICAgXCJUaGUgQUkgcmVwbHkgc3RyZWFtIGVuZGVkIGJlZm9yZSBjb21wbGV0aW9uLlwiLFxuICAgICAgICApO1xuICAgICAgfVxuICAgICAgY3VycmVudCA9IHJlcGx5O1xuICAgICAgaWYgKGV2ZW50ID09PSBcImZpbmFsXCIpIGZpbmFsID0gcmVwbHk7XG4gICAgICBvblVwZGF0ZShyZXBseSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChldmVudCA9PT0gXCJkZWx0YVwiKSB7XG4gICAgICBpZiAoXG4gICAgICAgICF2YWx1ZSB8fFxuICAgICAgICB0eXBlb2YgdmFsdWUgIT09IFwib2JqZWN0XCIgfHxcbiAgICAgICAgdHlwZW9mICh2YWx1ZSBhcyB7IGRlbHRhPzogdW5rbm93biB9KS5kZWx0YSAhPT0gXCJzdHJpbmdcIiB8fFxuICAgICAgICAhY3VycmVudCB8fFxuICAgICAgICBjdXJyZW50LnN0YXRlICE9PSBcImdlbmVyYXRpbmdcIlxuICAgICAgKSB7XG4gICAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcbiAgICAgICAgICBcIlRoZSBBSSByZXBseSBzdHJlYW0gY29udGFpbmVkIGFuIHVuZXhwZWN0ZWQgdGV4dCBkZWx0YS5cIixcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGRlbHRhID0gKHZhbHVlIGFzIHsgZGVsdGE6IHN0cmluZyB9KS5kZWx0YTtcbiAgICAgIHJlcGx5Qnl0ZXMgKz0gbmV3IFRleHRFbmNvZGVyKCkuZW5jb2RlKGRlbHRhKS5sZW5ndGg7XG4gICAgICBpZiAocmVwbHlCeXRlcyA+IDE2MDAwKVxuICAgICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXCJUaGUgQUkgcmVwbHkgZXhjZWVkZWQgdGhlIGFsbG93ZWQgc2l6ZS5cIik7XG4gICAgICBjdXJyZW50ID0geyAuLi5jdXJyZW50LCB0ZXh0OiBjdXJyZW50LnRleHQgKyBkZWx0YSB9O1xuICAgICAgb25VcGRhdGUoY3VycmVudCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChldmVudCA9PT0gXCJlcnJvclwiKSB7XG4gICAgICBjb25zdCBtZXNzYWdlID1cbiAgICAgICAgdmFsdWUgJiZcbiAgICAgICAgdHlwZW9mIHZhbHVlID09PSBcIm9iamVjdFwiICYmXG4gICAgICAgIHR5cGVvZiAodmFsdWUgYXMgeyBlcnJvcj86IHVua25vd24gfSkuZXJyb3IgPT09IFwic3RyaW5nXCJcbiAgICAgICAgICA/ICh2YWx1ZSBhcyB7IGVycm9yOiBzdHJpbmcgfSkuZXJyb3JcbiAgICAgICAgICA6IFwiVGhlIEFJIHJlcGx5IGNvdWxkIG5vdCBiZSBjb21wbGV0ZWQuXCI7XG4gICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IobWVzc2FnZSk7XG4gICAgfVxuICB9O1xuXG4gIHRyeSB7XG4gICAgZm9yICg7Oykge1xuICAgICAgY29uc3QgeyB2YWx1ZSwgZG9uZSB9ID0gYXdhaXQgcmVhZGVyLnJlYWQoKTtcbiAgICAgIHNpZ25hbC50aHJvd0lmQWJvcnRlZCgpO1xuICAgICAgaWYgKGRvbmUpIGJyZWFrO1xuICAgICAgYnVmZmVyICs9IGRlY29kZXIuZGVjb2RlKHZhbHVlLCB7IHN0cmVhbTogdHJ1ZSB9KTtcbiAgICAgIGJ1ZmZlciA9IGJ1ZmZlci5yZXBsYWNlKC9cXHJcXG4vZywgXCJcXG5cIik7XG4gICAgICBsZXQgYm91bmRhcnk6IG51bWJlcjtcbiAgICAgIHdoaWxlICgoYm91bmRhcnkgPSBidWZmZXIuaW5kZXhPZihcIlxcblxcblwiKSkgPj0gMCkge1xuICAgICAgICBzaWduYWwudGhyb3dJZkFib3J0ZWQoKTtcbiAgICAgICAgY29uc3QgZnJhbWUgPSBidWZmZXIuc2xpY2UoMCwgYm91bmRhcnkpO1xuICAgICAgICBpZiAoZnJhbWUubGVuZ3RoID4gNjU1MzYpXG4gICAgICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFwiVGhlIEFJIHJlcGx5IHN0cmVhbSBldmVudCB3YXMgdG9vIGxhcmdlLlwiKTtcbiAgICAgICAgcHJvY2Vzc0ZyYW1lKGZyYW1lKTtcbiAgICAgICAgYnVmZmVyID0gYnVmZmVyLnNsaWNlKGJvdW5kYXJ5ICsgMik7XG4gICAgICB9XG4gICAgICBpZiAoYnVmZmVyLmxlbmd0aCA+IDY1NTM2KVxuICAgICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXCJUaGUgQUkgcmVwbHkgc3RyZWFtIGV2ZW50IHdhcyB0b28gbGFyZ2UuXCIpO1xuICAgIH1cbiAgICBidWZmZXIgKz0gZGVjb2Rlci5kZWNvZGUoKTtcbiAgICBpZiAoYnVmZmVyLnRyaW0oKSkgcHJvY2Vzc0ZyYW1lKGJ1ZmZlcik7XG4gICAgaWYgKCFjdXJyZW50KVxuICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFwiVGhlIEFJIHJlcGx5IHN0cmVhbSBlbmRlZCB3aXRob3V0IGEgcmVwbHkuXCIpO1xuICAgIHJldHVybiBmaW5hbCA/PyBjdXJyZW50O1xuICB9IGZpbmFsbHkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCByZWFkZXIuY2FuY2VsKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvKiBUaGUgc3RyZWFtIG1heSBhbHJlYWR5IGJlIGNsb3NlZC4gKi9cbiAgICB9XG4gICAgcmVhZGVyLnJlbGVhc2VMb2NrKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBXb3Jrc3BhY2VFcnJvciB9IGZyb20gXCIuL3RyYW5zcG9ydFwiO1xuXG5leHBvcnQgZnVuY3Rpb24gc291cmNlTGluayh2YWx1ZT86IHN0cmluZyk6IHN0cmluZyB8IHVuZGVmaW5lZCB7XG4gIGlmICghdmFsdWUgfHwgdmFsdWUubGVuZ3RoID4gMjA0OCB8fCAvW1xcc1xcXFxcXHgwMC1cXHgxZlxceDdmXS8udGVzdCh2YWx1ZSkpXG4gICAgcmV0dXJuO1xuICB0cnkge1xuICAgIGlmICgvW1xceDAwLVxceDFmXFx4N2ZcXFxcXS8udGVzdChkZWNvZGVVUklDb21wb25lbnQodmFsdWUpKSkgcmV0dXJuO1xuICAgIGNvbnN0IHVybCA9IG5ldyBVUkwodmFsdWUpO1xuICAgIGlmIChcbiAgICAgICFbXCJodHRwczpcIiwgXCJodHRwOlwiXS5pbmNsdWRlcyh1cmwucHJvdG9jb2wpIHx8XG4gICAgICB1cmwudXNlcm5hbWUgfHxcbiAgICAgIHVybC5wYXNzd29yZCB8fFxuICAgICAgdXJsLnBvcnQgfHxcbiAgICAgICEvXig/OlthLXowLTldKD86W2EtejAtOS1dezAsNjF9W2EtejAtOV0pP1xcLikrW2Etel1bYS16MC05LV17MSw2Mn0kLy50ZXN0KFxuICAgICAgICB1cmwuaG9zdG5hbWUsXG4gICAgICApIHx8XG4gICAgICAvXFwuKGxvY2FsaG9zdHxsb2NhbHxpbnRlcm5hbHxsYW58aG9tZXxpbnZhbGlkfHRlc3R8b25pb24pJC8udGVzdChcbiAgICAgICAgdXJsLmhvc3RuYW1lLFxuICAgICAgKVxuICAgIClcbiAgICAgIHJldHVybjtcbiAgICByZXR1cm4gdXJsLmhyZWY7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybjtcbiAgfVxufVxuXG5leHBvcnQgY29uc3QgaWRlbnRpZmllciA9ICh2YWx1ZTogc3RyaW5nKSA9PiB7XG4gIGlmICghL15bYS1mMC05LV17MzZ9JC9pLnRlc3QodmFsdWUpKVxuICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcIlRoaXMgd29ya3NwYWNlIGl0ZW0gaXMgaW52YWxpZC5cIik7XG4gIHJldHVybiB2YWx1ZTtcbn07XG5cbmV4cG9ydCBjb25zdCBkaWdlc3RJZGVudGlmaWVyID0gKHZhbHVlOiBzdHJpbmcpID0+IHtcbiAgaWYgKCEvXlthLWYwLTldezY0fSQvLnRlc3QodmFsdWUpKVxuICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcIlRoaXMgc3VnZ2VzdGlvbiBpcyBpbnZhbGlkLlwiKTtcbiAgcmV0dXJuIHZhbHVlO1xufTtcblxuZXhwb3J0IGNvbnN0IGNvZGVSZXZpZXdSZXF1ZXN0S2V5ID0gKHZhbHVlOiBzdHJpbmcpID0+IHtcbiAgaWYgKCEvXltBLVphLXowLTlfLjotXXs4LDExMH0kLy50ZXN0KHZhbHVlKSlcbiAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXCJUaGUgbW9kZWwgcmV2aWV3IHJlcXVlc3Qga2V5IGlzIGludmFsaWQuXCIpO1xuICByZXR1cm4gdmFsdWU7XG59O1xuIiwgImltcG9ydCB7IHJlYWRDb252ZXJzYXRpb25SZXBseSB9IGZyb20gXCIuL2NvbnZlcnNhdGlvbi1yZXBseS1zdHJlYW1cIjtcbmltcG9ydCB7XG4gIHRyYW5zcG9ydEtleSxcbiAgV29ya3NwYWNlRXJyb3IsXG4gIHR5cGUgRW5kcG9pbnRDb250ZXh0LFxufSBmcm9tIFwiLi4vdHJhbnNwb3J0XCI7XG5pbXBvcnQgeyBpZGVudGlmaWVyIH0gZnJvbSBcIi4uL3ZhbGlkYXRpb25cIjtcbmltcG9ydCB0eXBlIHsgTWVtb3J5UGluIH0gZnJvbSBcIi4uL2FnZW50LXR5cGVzXCI7XG5pbXBvcnQgdHlwZSB7XG4gIENvbnZlcnNhdGlvblJlY29yZCxcbiAgQXNzaXN0YW50UmVwbHksXG4gIFRhc2tCcmllZixcbiAgVGFza0JyaWVmUHJldmlldyxcbiAgQ29udmVyc2F0aW9uTWVzc2FnZVJlY29yZCxcbiAgQ29udmVyc2F0aW9uQWN0aXZpdHlSZWNvcmQsXG59IGZyb20gXCIuLi9jb252ZXJzYXRpb24tdHlwZXNcIjtcblxudHlwZSBDb252ZXJzYXRpb25BY3Rpdml0eVBhZ2UgPSB7XG4gIGl0ZW1zOiBDb252ZXJzYXRpb25BY3Rpdml0eVJlY29yZFtdO1xuICBtZXNzYWdlX3NlcXVlbmNlOiBudW1iZXI7XG4gIG5leHRfY3Vyc29yOiBzdHJpbmc7XG4gIGhhc19tb3JlOiBib29sZWFuO1xufTtcblxuZXhwb3J0IGNvbnN0IGNvbnZlcnNhdGlvbnNFbmRwb2ludHMgPSB7XG4gIGFzeW5jIHJlcGx5VG9Db252ZXJzYXRpb25NZXNzYWdlU3RyZWFtKFxuICAgIGlkOiBzdHJpbmcsXG4gICAgbWVzc2FnZUlkOiBzdHJpbmcsXG4gICAgc2VxdWVuY2U6IG51bWJlcixcbiAgICBvblVwZGF0ZTogKHJlcGx5OiBBc3Npc3RhbnRSZXBseSkgPT4gdm9pZCxcbiAgICBzaWduYWw/OiBBYm9ydFNpZ25hbCxcbiAgICBwcm9qZWN0SWQ/OiBzdHJpbmcsXG4gICk6IFByb21pc2U8QXNzaXN0YW50UmVwbHk+IHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLnN0cmVhbShcbiAgICAgIGAvYXBpL3YxL2NvbnZlcnNhdGlvbnMvJHtpZGVudGlmaWVyKGlkKX0vbWVzc2FnZXMvJHtpZGVudGlmaWVyKG1lc3NhZ2VJZCl9L3JlcGx5L3N0cmVhbWAsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHtcbiAgICAgICAgICBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIixcbiAgICAgICAgICBBY2NlcHQ6IFwidGV4dC9ldmVudC1zdHJlYW1cIixcbiAgICAgICAgfSxcbiAgICAgICAgc2lnbmFsLFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgICAgZXhwZWN0ZWRfc2VxdWVuY2U6IHNlcXVlbmNlLFxuICAgICAgICAgIC4uLihwcm9qZWN0SWQgPyB7IHByb2plY3RfaWQ6IGlkZW50aWZpZXIocHJvamVjdElkKSB9IDoge30pLFxuICAgICAgICB9KSxcbiAgICAgIH0sXG4gICAgICA3NTAwMCxcbiAgICAgIChyZXNwb25zZSwgc3RyZWFtU2lnbmFsKSA9PlxuICAgICAgICByZWFkQ29udmVyc2F0aW9uUmVwbHkocmVzcG9uc2UsIG9uVXBkYXRlLCBzdHJlYW1TaWduYWwpLFxuICAgICk7XG4gIH0sXG5cbiAgYXN5bmMgcmVwbHlUb0NvbnZlcnNhdGlvbk1lc3NhZ2UoXG4gICAgaWQ6IHN0cmluZyxcbiAgICBtZXNzYWdlSWQ6IHN0cmluZyxcbiAgICBzZXF1ZW5jZTogbnVtYmVyLFxuICAgIHNpZ25hbD86IEFib3J0U2lnbmFsLFxuICAgIHByb2plY3RJZD86IHN0cmluZyxcbiAgKSB7XG4gICAgcmV0dXJuIChcbiAgICAgIGF3YWl0IHRoaXNbdHJhbnNwb3J0S2V5XS5yZXNwb25zZShcbiAgICAgICAgYC9hcGkvdjEvY29udmVyc2F0aW9ucy8ke2lkZW50aWZpZXIoaWQpfS9tZXNzYWdlcy8ke2lkZW50aWZpZXIobWVzc2FnZUlkKX0vcmVwbHlgLFxuICAgICAgICB7XG4gICAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgICAgc2lnbmFsLFxuICAgICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHtcbiAgICAgICAgICAgIGV4cGVjdGVkX3NlcXVlbmNlOiBzZXF1ZW5jZSxcbiAgICAgICAgICAgIC4uLihwcm9qZWN0SWQgPyB7IHByb2plY3RfaWQ6IGlkZW50aWZpZXIocHJvamVjdElkKSB9IDoge30pLFxuICAgICAgICAgIH0pLFxuICAgICAgICB9LFxuICAgICAgICA3NTAwMCxcbiAgICAgIClcbiAgICApLmpzb24oKSBhcyBQcm9taXNlPEFzc2lzdGFudFJlcGx5PjtcbiAgfSxcblxuICBjb252ZXJzYXRpb25zKHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHsgaXRlbXM6IENvbnZlcnNhdGlvblJlY29yZFtdIH0+KFxuICAgICAgXCIvYXBpL3YxL2NvbnZlcnNhdGlvbnNcIixcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBjb252ZXJzYXRpb24oaWQ6IHN0cmluZywgc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248Q29udmVyc2F0aW9uUmVjb3JkPihcbiAgICAgIGAvYXBpL3YxL2NvbnZlcnNhdGlvbnMvJHtpZGVudGlmaWVyKGlkKX1gLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICApO1xuICB9LFxuXG4gIGNyZWF0ZUNvbnZlcnNhdGlvbih0aXRsZTogc3RyaW5nLCBrZXk6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxDb252ZXJzYXRpb25SZWNvcmQ+KFxuICAgICAgXCIvYXBpL3YxL2NvbnZlcnNhdGlvbnNcIixcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiwgXCJJZGVtcG90ZW5jeS1LZXlcIjoga2V5IH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgdGl0bGUgfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgcmVuYW1lQ29udmVyc2F0aW9uKGlkOiBzdHJpbmcsIHRpdGxlOiBzdHJpbmcsIGV4cGVjdGVkVXBkYXRlZEF0OiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248Q29udmVyc2F0aW9uUmVjb3JkPihcbiAgICAgIGAvYXBpL3YxL2NvbnZlcnNhdGlvbnMvJHtpZGVudGlmaWVyKGlkKX1gLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUEFUQ0hcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IHRpdGxlLCBleHBlY3RlZF91cGRhdGVkX2F0OiBleHBlY3RlZFVwZGF0ZWRBdCB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICBjb252ZXJzYXRpb25NZXNzYWdlcyhpZDogc3RyaW5nLCBzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICBpdGVtczogQ29udmVyc2F0aW9uTWVzc2FnZVJlY29yZFtdO1xuICAgICAgbmV4dF9jdXJzb3I6IG51bWJlcjtcbiAgICB9PihgL2FwaS92MS9jb252ZXJzYXRpb25zLyR7aWRlbnRpZmllcihpZCl9L21lc3NhZ2VzYCwgeyBzaWduYWwgfSk7XG4gIH0sXG5cbiAgYXN5bmMgY29udmVyc2F0aW9uSGlzdG9yeShpZDogc3RyaW5nLCBzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIC8vIEV4aXN0aW5nIEFQSSBpcyBjdXJzb3ItcGFnaW5hdGVkOyBuZXZlciBzaWxlbnRseSBoaWRlIHJlY2VudCBtZXNzYWdlc1xuICAgIC8vIG9uY2UgdGhlIGZpcnN0IHBhZ2UgcmVhY2hlcyA1MCBpdGVtcy5cbiAgICBjb25zdCBpdGVtczogQ29udmVyc2F0aW9uTWVzc2FnZVJlY29yZFtdID0gW107XG4gICAgbGV0IGN1cnNvciA9IDA7XG4gICAgZm9yIChsZXQgcGFnZSA9IDA7IHBhZ2UgPCAyMDsgcGFnZSArPSAxKSB7XG4gICAgICBjb25zdCBiYXRjaCA9IGF3YWl0IHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgICAgaXRlbXM6IENvbnZlcnNhdGlvbk1lc3NhZ2VSZWNvcmRbXTtcbiAgICAgICAgbmV4dF9jdXJzb3I6IG51bWJlcjtcbiAgICAgIH0+KFxuICAgICAgICBgL2FwaS92MS9jb252ZXJzYXRpb25zLyR7aWRlbnRpZmllcihpZCl9L21lc3NhZ2VzP2FmdGVyPSR7Y3Vyc29yfSZsaW1pdD0xMDBgLFxuICAgICAgICB7IHNpZ25hbCB9LFxuICAgICAgKTtcbiAgICAgIGl0ZW1zLnB1c2goLi4uYmF0Y2guaXRlbXMpO1xuICAgICAgaWYgKGJhdGNoLml0ZW1zLmxlbmd0aCA8IDEwMClcbiAgICAgICAgcmV0dXJuIHsgaXRlbXMsIG5leHRfY3Vyc29yOiBiYXRjaC5uZXh0X2N1cnNvciB9O1xuICAgICAgaWYgKGJhdGNoLm5leHRfY3Vyc29yIDw9IGN1cnNvcilcbiAgICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFwiQ29udmVyc2F0aW9uIHBhZ2luYXRpb24gZGlkIG5vdCBhZHZhbmNlLlwiKTtcbiAgICAgIGN1cnNvciA9IGJhdGNoLm5leHRfY3Vyc29yO1xuICAgIH1cbiAgICByZXR1cm4geyBpdGVtcywgbmV4dF9jdXJzb3I6IGN1cnNvciB9O1xuICB9LFxuXG4gIGFwcGVuZENvbnZlcnNhdGlvbk1lc3NhZ2UoXG4gICAgaWQ6IHN0cmluZyxcbiAgICB0ZXh0OiBzdHJpbmcsXG4gICAga2V5OiBzdHJpbmcsXG4gICAgc2VsZWN0ZWRSZXNvdXJjZUlkczogc3RyaW5nW10gPSBbXSxcbiAgKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPENvbnZlcnNhdGlvbk1lc3NhZ2VSZWNvcmQ+KFxuICAgICAgYC9hcGkvdjEvY29udmVyc2F0aW9ucy8ke2lkZW50aWZpZXIoaWQpfS9tZXNzYWdlc2AsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgIHRleHQsXG4gICAgICAgICAgY2xpZW50X3JlcXVlc3Rfa2V5OiBrZXksXG4gICAgICAgICAgc2VsZWN0ZWRfcmVzb3VyY2VfaWRzOiBzZWxlY3RlZFJlc291cmNlSWRzLFxuICAgICAgICB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICBwcm9wb3NlQ29udmVyc2F0aW9uVGFza0JyaWVmKFxuICAgIGlkOiBzdHJpbmcsXG4gICAgbWVzc2FnZUlkOiBzdHJpbmcsXG4gICAgc2VxdWVuY2U6IG51bWJlcixcbiAgICBwcm9qZWN0SWQ/OiBzdHJpbmcgfCBudWxsLFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248VGFza0JyaWVmUHJldmlldz4oXG4gICAgICBcIi9hcGkvdjEvY29udmVyc2F0aW9ucy9cIiArXG4gICAgICAgIGlkZW50aWZpZXIoaWQpICtcbiAgICAgICAgXCIvbWVzc2FnZXMvXCIgK1xuICAgICAgICBpZGVudGlmaWVyKG1lc3NhZ2VJZCkgK1xuICAgICAgICBcIi90YXNrLWJyaWVmL3Byb3Bvc2VcIixcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgICAgZXhwZWN0ZWRfc2VxdWVuY2U6IHNlcXVlbmNlLFxuICAgICAgICAgIC4uLihwcm9qZWN0SWQgPyB7IHByb2plY3RfaWQ6IGlkZW50aWZpZXIocHJvamVjdElkKSB9IDoge30pLFxuICAgICAgICB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICBwcmV2aWV3Q29udmVyc2F0aW9uVGFza0JyaWVmKFxuICAgIGlkOiBzdHJpbmcsXG4gICAgbWVzc2FnZUlkOiBzdHJpbmcsXG4gICAgc2VxdWVuY2U6IG51bWJlcixcbiAgICBicmllZjogVGFza0JyaWVmLFxuICAgIHByb2plY3RJZD86IHN0cmluZyB8IG51bGwsXG4gICAgbWVtb3J5UGlucz86IE1lbW9yeVBpbltdLFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248VGFza0JyaWVmUHJldmlldz4oXG4gICAgICBcIi9hcGkvdjEvY29udmVyc2F0aW9ucy9cIiArXG4gICAgICAgIGlkZW50aWZpZXIoaWQpICtcbiAgICAgICAgXCIvbWVzc2FnZXMvXCIgK1xuICAgICAgICBpZGVudGlmaWVyKG1lc3NhZ2VJZCkgK1xuICAgICAgICBcIi90YXNrLWJyaWVmL3ByZXZpZXdcIixcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgICAgZXhwZWN0ZWRfc2VxdWVuY2U6IHNlcXVlbmNlLFxuICAgICAgICAgIGJyaWVmLFxuICAgICAgICAgIC4uLihwcm9qZWN0SWQgPyB7IHByb2plY3RfaWQ6IGlkZW50aWZpZXIocHJvamVjdElkKSB9IDoge30pLFxuICAgICAgICAgIC4uLihtZW1vcnlQaW5zICE9PSB1bmRlZmluZWQgPyB7IG1lbW9yeV9waW5zOiBtZW1vcnlQaW5zIH0gOiB7fSksXG4gICAgICAgIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIGRpc3BhdGNoQ29udmVyc2F0aW9uTWVzc2FnZShcbiAgICBpZDogc3RyaW5nLFxuICAgIG1lc3NhZ2VJZDogc3RyaW5nLFxuICAgIHNlcXVlbmNlOiBudW1iZXIsXG4gICAgcHJvamVjdElkPzogc3RyaW5nIHwgbnVsbCxcbiAgICBtZW1vcnlQaW5zPzogTWVtb3J5UGluW10sXG4gICAgcmV2aWV3ZWRCcmllZj86IFRhc2tCcmllZixcbiAgICBjYW5vbmljYWxEaWdlc3Q/OiBzdHJpbmcsXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICBydW5faWQ6IHN0cmluZztcbiAgICAgIHN0YXRlOiBzdHJpbmc7XG4gICAgICByZXBsYXllZDogYm9vbGVhbjtcbiAgICB9PihcbiAgICAgIGAvYXBpL3YxL2NvbnZlcnNhdGlvbnMvJHtpZGVudGlmaWVyKGlkKX0vbWVzc2FnZXMvJHtpZGVudGlmaWVyKG1lc3NhZ2VJZCl9L2Rpc3BhdGNoYCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgICAgZXhwZWN0ZWRfc2VxdWVuY2U6IHNlcXVlbmNlLFxuICAgICAgICAgIG91dHB1dF9sYW5ndWFnZTogcmV2aWV3ZWRCcmllZj8ub3V0cHV0X2xhbmd1YWdlID8/IFwiYXV0b1wiLFxuICAgICAgICAgIC4uLihwcm9qZWN0SWQgPyB7IHByb2plY3RfaWQ6IGlkZW50aWZpZXIocHJvamVjdElkKSB9IDoge30pLFxuICAgICAgICAgIC4uLihtZW1vcnlQaW5zICE9PSB1bmRlZmluZWQgPyB7IG1lbW9yeV9waW5zOiBtZW1vcnlQaW5zIH0gOiB7fSksXG4gICAgICAgICAgLi4uKHJldmlld2VkQnJpZWYgJiYgY2Fub25pY2FsRGlnZXN0XG4gICAgICAgICAgICA/IHtcbiAgICAgICAgICAgICAgICByZXZpZXdlZF9icmllZjogcmV2aWV3ZWRCcmllZixcbiAgICAgICAgICAgICAgICBleHBlY3RlZF9kaWdlc3Q6IGNhbm9uaWNhbERpZ2VzdCxcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgOiB7fSksXG4gICAgICAgIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIHN0ZWVyQ29udmVyc2F0aW9uQWdlbnQoXG4gICAgaWQ6IHN0cmluZyxcbiAgICBtZXNzYWdlSWQ6IHN0cmluZyxcbiAgICBzZXF1ZW5jZTogbnVtYmVyLFxuICAgIGV4cGVjdGVkU3RlZXJpbmdSZXZpc2lvbjogbnVtYmVyLFxuICAgIGluc3RydWN0aW9uOiBzdHJpbmcsXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICBydW5faWQ6IHN0cmluZztcbiAgICAgIHN0YXRlOiBzdHJpbmc7XG4gICAgICBzdGVlcmluZ19yZXZpc2lvbjogbnVtYmVyO1xuICAgICAgZXZlbnRfc2VxdWVuY2U6IG51bWJlcjtcbiAgICB9PihcbiAgICAgIGAvYXBpL3YxL2NvbnZlcnNhdGlvbnMvJHtpZGVudGlmaWVyKGlkKX0vbWVzc2FnZXMvJHtpZGVudGlmaWVyKG1lc3NhZ2VJZCl9L3N0ZWVyYCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgICAgZXhwZWN0ZWRfc2VxdWVuY2U6IHNlcXVlbmNlLFxuICAgICAgICAgIGV4cGVjdGVkX3N0ZWVyaW5nX3JldmlzaW9uOiBleHBlY3RlZFN0ZWVyaW5nUmV2aXNpb24sXG4gICAgICAgICAgaW5zdHJ1Y3Rpb24sXG4gICAgICAgIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIGNhbmNlbENvbnZlcnNhdGlvbkFnZW50KFxuICAgIGlkOiBzdHJpbmcsXG4gICAgbWVzc2FnZUlkOiBzdHJpbmcsXG4gICAgc2VxdWVuY2U6IG51bWJlcixcbiAgICBldmVudFNlcXVlbmNlOiBudW1iZXIsXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICBydW5faWQ6IHN0cmluZztcbiAgICAgIHN0YXRlOiBzdHJpbmc7XG4gICAgICBldmVudF9zZXF1ZW5jZTogbnVtYmVyO1xuICAgIH0+KFxuICAgICAgYC9hcGkvdjEvY29udmVyc2F0aW9ucy8ke2lkZW50aWZpZXIoaWQpfS9tZXNzYWdlcy8ke2lkZW50aWZpZXIobWVzc2FnZUlkKX0vY2FuY2VsYCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgICAgZXhwZWN0ZWRfc2VxdWVuY2U6IHNlcXVlbmNlLFxuICAgICAgICAgIGV4cGVjdGVkX2V2ZW50X3NlcXVlbmNlOiBldmVudFNlcXVlbmNlLFxuICAgICAgICB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICBjb252ZXJzYXRpb25BY3Rpdml0eShcbiAgICBpZDogc3RyaW5nLFxuICAgIHNpZ25hbD86IEFib3J0U2lnbmFsLFxuICAgIGFmdGVyPzogc3RyaW5nLFxuICAgIGxpbWl0ID0gNTAsXG4gICkge1xuICAgIGNvbnN0IHF1ZXJ5ID1cbiAgICAgIGFmdGVyID09PSB1bmRlZmluZWRcbiAgICAgICAgPyBcIlwiXG4gICAgICAgIDogYD9hZnRlcj0ke2VuY29kZVVSSUNvbXBvbmVudChhZnRlcil9JmxpbWl0PSR7bGltaXR9YDtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248Q29udmVyc2F0aW9uQWN0aXZpdHlQYWdlPihcbiAgICAgIGAvYXBpL3YxL2NvbnZlcnNhdGlvbnMvJHtpZGVudGlmaWVyKGlkKX0vYWN0aXZpdHkke3F1ZXJ5fWAsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gIH0sXG5cbiAgYXN5bmMgY29udmVyc2F0aW9uQWN0aXZpdHlIaXN0b3J5KGlkOiBzdHJpbmcsIHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgLy8gS2V5c2V0LXJlcGxheSBhbGwgYWN0aXZpdHkgY2FyZHMgKGluY2x1ZGluZyBvbGRlciB0aGFuIHRoZSBsYXRlc3QgNTApLlxuICAgIC8vIFJlLWZldGNoaW5nIGlzIGludGVudGlvbmFsbHkgcmVhZC1vbmx5OiBydW4gc3RhdGVzIG1heSBjaGFuZ2Ugd2l0aG91dFxuICAgIC8vIGEgbmV3IG1lc3NhZ2UsIHNvIGEgbWVzc2FnZSBjdXJzb3IgaXMgbm90IGEgcnVuLWV2ZW50IHN1YnNjcmlwdGlvbi5cbiAgICBjb25zdCBpdGVtczogQ29udmVyc2F0aW9uQWN0aXZpdHlSZWNvcmRbXSA9IFtdO1xuICAgIGxldCBjdXJzb3IgPSBcInN0YXJ0XCI7XG4gICAgZm9yIChsZXQgcGFnZSA9IDA7IHBhZ2UgPCAyMDsgcGFnZSArPSAxKSB7XG4gICAgICBjb25zdCByZXN1bHQgPSBhd2FpdCB0aGlzLmNvbnZlcnNhdGlvbkFjdGl2aXR5KGlkLCBzaWduYWwsIGN1cnNvciwgMTAwKTtcbiAgICAgIGl0ZW1zLnB1c2goLi4ucmVzdWx0Lml0ZW1zKTtcbiAgICAgIGlmICghcmVzdWx0Lmhhc19tb3JlKVxuICAgICAgICByZXR1cm4geyBpdGVtcywgbWVzc2FnZV9zZXF1ZW5jZTogcmVzdWx0Lm1lc3NhZ2Vfc2VxdWVuY2UgfTtcbiAgICAgIGlmIChyZXN1bHQubmV4dF9jdXJzb3IgPT09IGN1cnNvcikge1xuICAgICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICAgICAgXCJDb252ZXJzYXRpb24gYWN0aXZpdHkgcGFnaW5hdGlvbiBkaWQgbm90IGFkdmFuY2UuXCIsXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgICBjdXJzb3IgPSByZXN1bHQubmV4dF9jdXJzb3I7XG4gICAgfVxuICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcbiAgICAgIFwiQ29udmVyc2F0aW9uIGFjdGl2aXR5IGV4Y2VlZHMgdGhlIHN1cHBvcnRlZCBwYWdlIGxpbWl0LlwiLFxuICAgICk7XG4gIH0sXG5cbiAgZGVsZXRlQ29udmVyc2F0aW9uKGlkOiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248eyBpZDogc3RyaW5nOyBkZWxldGVkOiBib29sZWFuIH0+KFxuICAgICAgYC9hcGkvdjEvY29udmVyc2F0aW9ucy8ke2lkZW50aWZpZXIoaWQpfWAsXG4gICAgICB7IG1ldGhvZDogXCJERUxFVEVcIiB9LFxuICAgICk7XG4gIH0sXG59IHNhdGlzZmllcyBUaGlzVHlwZTxcbiAgRW5kcG9pbnRDb250ZXh0ICYge1xuICAgIGNvbnZlcnNhdGlvbkFjdGl2aXR5KFxuICAgICAgaWQ6IHN0cmluZyxcbiAgICAgIHNpZ25hbD86IEFib3J0U2lnbmFsLFxuICAgICAgYWZ0ZXI/OiBzdHJpbmcsXG4gICAgICBsaW1pdD86IG51bWJlcixcbiAgICApOiBQcm9taXNlPENvbnZlcnNhdGlvbkFjdGl2aXR5UGFnZT47XG4gIH1cbj47XG4iLCAiaW1wb3J0IHsgdHJhbnNwb3J0S2V5LCB0eXBlIEVuZHBvaW50Q29udGV4dCB9IGZyb20gXCIuLi90cmFuc3BvcnRcIjtcbmltcG9ydCB7IGlkZW50aWZpZXIgfSBmcm9tIFwiLi4vdmFsaWRhdGlvblwiO1xuaW1wb3J0IHR5cGUgeyBQcm9qZWN0UmVjb3JkLCBQcm9qZWN0RGV0YWlsIH0gZnJvbSBcIi4uL3dvcmstdHlwZXNcIjtcblxuZXhwb3J0IGNvbnN0IHByb2plY3RzRW5kcG9pbnRzID0ge1xuICBwcm9qZWN0cyhzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7IGl0ZW1zOiBQcm9qZWN0UmVjb3JkW10gfT4oXG4gICAgICBcIi9hcGkvdjEvcHJvamVjdHNcIixcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBwcm9qZWN0KGlkOiBzdHJpbmcsIHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPFByb2plY3REZXRhaWw+KFxuICAgICAgYC9hcGkvdjEvcHJvamVjdHMvJHtpZGVudGlmaWVyKGlkKX1gLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICApO1xuICB9LFxuXG4gIGNyZWF0ZVByb2plY3QobmFtZTogc3RyaW5nLCBkZXNjcmlwdGlvbjogc3RyaW5nLCBrZXk6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxQcm9qZWN0UmVjb3JkPihcIi9hcGkvdjEvcHJvamVjdHNcIiwge1xuICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsIFwiSWRlbXBvdGVuY3ktS2V5XCI6IGtleSB9LFxuICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBuYW1lLCBkZXNjcmlwdGlvbiB9KSxcbiAgICB9KTtcbiAgfSxcblxuICBlZGl0UHJvamVjdChpZDogc3RyaW5nLCBuYW1lOiBzdHJpbmcsIGRlc2NyaXB0aW9uOiBzdHJpbmcsIHJldmlzaW9uOiBudW1iZXIpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248UHJvamVjdFJlY29yZD4oXG4gICAgICBgL2FwaS92MS9wcm9qZWN0cy8ke2lkZW50aWZpZXIoaWQpfWAsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQQVRDSFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHtcbiAgICAgICAgICBuYW1lLFxuICAgICAgICAgIGRlc2NyaXB0aW9uLFxuICAgICAgICAgIGV4cGVjdGVkX3JldmlzaW9uOiByZXZpc2lvbixcbiAgICAgICAgfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgbGlua1Byb2plY3RSZXNvdXJjZShcbiAgICBpZDogc3RyaW5nLFxuICAgIHJlc291cmNlVHlwZTogXCJjb252ZXJzYXRpb25cIiB8IFwiZG9jdW1lbnRcIixcbiAgICByZXNvdXJjZUlkOiBzdHJpbmcsXG4gICAgcmV2aXNpb246IG51bWJlcixcbiAgKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPFByb2plY3REZXRhaWw+KFxuICAgICAgYC9hcGkvdjEvcHJvamVjdHMvJHtpZGVudGlmaWVyKGlkKX0vcmVzb3VyY2VzYCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgICAgcmVzb3VyY2VfdHlwZTogcmVzb3VyY2VUeXBlLFxuICAgICAgICAgIHJlc291cmNlX2lkOiBpZGVudGlmaWVyKHJlc291cmNlSWQpLFxuICAgICAgICAgIGV4cGVjdGVkX3JldmlzaW9uOiByZXZpc2lvbixcbiAgICAgICAgfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgdW5saW5rUHJvamVjdFJlc291cmNlKFxuICAgIGlkOiBzdHJpbmcsXG4gICAgcmVzb3VyY2VUeXBlOiBcImNvbnZlcnNhdGlvblwiIHwgXCJkb2N1bWVudFwiLFxuICAgIHJlc291cmNlSWQ6IHN0cmluZyxcbiAgICByZXZpc2lvbjogbnVtYmVyLFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248UHJvamVjdERldGFpbD4oXG4gICAgICBgL2FwaS92MS9wcm9qZWN0cy8ke2lkZW50aWZpZXIoaWQpfS9yZXNvdXJjZXMvJHtyZXNvdXJjZVR5cGV9LyR7aWRlbnRpZmllcihyZXNvdXJjZUlkKX1gLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiREVMRVRFXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBleHBlY3RlZF9yZXZpc2lvbjogcmV2aXNpb24gfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgZGVsZXRlUHJvamVjdChpZDogc3RyaW5nLCByZXZpc2lvbjogbnVtYmVyKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHsgbWVzc2FnZTogc3RyaW5nIH0+KFxuICAgICAgYC9hcGkvdjEvcHJvamVjdHMvJHtpZGVudGlmaWVyKGlkKX1gLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiREVMRVRFXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBleHBlY3RlZF9yZXZpc2lvbjogcmV2aXNpb24gfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG59IHNhdGlzZmllcyBUaGlzVHlwZTxFbmRwb2ludENvbnRleHQ+O1xuIiwgImltcG9ydCB7IHRyYW5zcG9ydEtleSwgdHlwZSBFbmRwb2ludENvbnRleHQgfSBmcm9tIFwiLi4vdHJhbnNwb3J0XCI7XG5pbXBvcnQge1xuICBjb2RlUmV2aWV3UmVxdWVzdEtleSxcbiAgZGlnZXN0SWRlbnRpZmllcixcbiAgaWRlbnRpZmllcixcbn0gZnJvbSBcIi4uL3ZhbGlkYXRpb25cIjtcbmltcG9ydCB0eXBlIHtcbiAgRmx5Q29kZVN0YXR1cyxcbiAgRmx5V29ya3NwYWNlRmlsZSxcbiAgRmx5V29ya3NwYWNlTWFuaWZlc3QsXG4gIEZseVdvcmtzcGFjZVN5bmMsXG4gIEZseVBhdGNoUHJvcG9zYWwsXG4gIEZseVJlcG9zaXRvcnlUZXN0LFxuICBGbHlUZXN0T3B0aW9ucyxcbiAgRmx5VGVzdEFkbWlzc2lvbixcbn0gZnJvbSBcIi4uL2ZseS10eXBlc1wiO1xuXG5leHBvcnQgY29uc3QgZmx5RW5kcG9pbnRzID0ge1xuICBmbHlDb2RlU3RhdHVzKHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEZseUNvZGVTdGF0dXM+KFwiL2FwaS92MS9mbHkvY29kZS9zdGF0dXNcIiwge1xuICAgICAgc2lnbmFsLFxuICAgIH0pO1xuICB9LFxuXG4gIGZseVdvcmtzcGFjZShwcm9qZWN0SWQ6IHN0cmluZywgc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248Rmx5V29ya3NwYWNlTWFuaWZlc3Q+KFxuICAgICAgYC9hcGkvdjEvcHJvamVjdHMvJHtpZGVudGlmaWVyKHByb2plY3RJZCl9L2ZseS93b3Jrc3BhY2VgLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICApO1xuICB9LFxuXG4gIHN5bmNGbHlXb3Jrc3BhY2UocHJvamVjdElkOiBzdHJpbmcsIHBheWxvYWQ6IEZseVdvcmtzcGFjZVN5bmMpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248XG4gICAgICBPbWl0PEZseVdvcmtzcGFjZU1hbmlmZXN0LCBcImZpbGVzXCI+ICYge1xuICAgICAgICBmaWxlczogQXJyYXk8XG4gICAgICAgICAgUGljazxGbHlXb3Jrc3BhY2VGaWxlLCBcInBhdGhcIiB8IFwic2hhMjU2XCIgfCBcImJ5dGVfc2l6ZVwiIHwgXCJvcmlnaW5cIj5cbiAgICAgICAgPjtcbiAgICAgIH1cbiAgICA+KGAvYXBpL3YxL3Byb2plY3RzLyR7aWRlbnRpZmllcihwcm9qZWN0SWQpfS9mbHkvd29ya3NwYWNlYCwge1xuICAgICAgbWV0aG9kOiBcIlBVVFwiLFxuICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkocGF5bG9hZCksXG4gICAgfSk7XG4gIH0sXG5cbiAgZmx5UGF0Y2hQcm9wb3NhbHMocHJvamVjdElkOiBzdHJpbmcsIHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEZseVBhdGNoUHJvcG9zYWxbXT4oXG4gICAgICBgL2FwaS92MS9wcm9qZWN0cy8ke2lkZW50aWZpZXIocHJvamVjdElkKX0vZmx5L3BhdGNoLXByb3Bvc2Fsc2AsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gIH0sXG5cbiAgZ2VuZXJhdGVGbHlQYXRjaChcbiAgICBwcm9qZWN0SWQ6IHN0cmluZyxcbiAgICByZXZpc2lvbjogbnVtYmVyLFxuICAgIGluc3RydWN0aW9uOiBzdHJpbmcsXG4gICAga2V5OiBzdHJpbmcsXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV1cbiAgICAgIC5yZXNwb25zZShcbiAgICAgICAgYC9hcGkvdjEvcHJvamVjdHMvJHtpZGVudGlmaWVyKHByb2plY3RJZCl9L2ZseS9wYXRjaC1wcm9wb3NhbHMvZ2VuZXJhdGVgLFxuICAgICAgICB7XG4gICAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgICBoZWFkZXJzOiB7XG4gICAgICAgICAgICBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIixcbiAgICAgICAgICAgIFwiSWRlbXBvdGVuY3ktS2V5XCI6IGNvZGVSZXZpZXdSZXF1ZXN0S2V5KGtleSksXG4gICAgICAgICAgfSxcbiAgICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IGV4cGVjdGVkX3JldmlzaW9uOiByZXZpc2lvbiwgaW5zdHJ1Y3Rpb24gfSksXG4gICAgICAgIH0sXG4gICAgICAgIDc1MDAwLFxuICAgICAgKVxuICAgICAgLnRoZW4oKHJlc3BvbnNlKSA9PiByZXNwb25zZS5qc29uKCkgYXMgUHJvbWlzZTxGbHlQYXRjaFByb3Bvc2FsPik7XG4gIH0sXG5cbiAgZmx5UGF0Y2hQcm9wb3NhbChcbiAgICBwcm9qZWN0SWQ6IHN0cmluZyxcbiAgICBwcm9wb3NhbElkOiBzdHJpbmcsXG4gICAgc2lnbmFsPzogQWJvcnRTaWduYWwsXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxGbHlQYXRjaFByb3Bvc2FsPihcbiAgICAgIGAvYXBpL3YxL3Byb2plY3RzLyR7aWRlbnRpZmllcihwcm9qZWN0SWQpfS9mbHkvcGF0Y2gtcHJvcG9zYWxzLyR7aWRlbnRpZmllcihwcm9wb3NhbElkKX1gLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICApO1xuICB9LFxuXG4gIHJldmlld0ZseVBhdGNoKFxuICAgIHByb2plY3RJZDogc3RyaW5nLFxuICAgIHByb3Bvc2FsSWQ6IHN0cmluZyxcbiAgICBkaWdlc3Q6IHN0cmluZyxcbiAgICBkZWNpc2lvbjogXCJhcHByb3ZlXCIgfCBcInJlamVjdFwiLFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248Rmx5UGF0Y2hQcm9wb3NhbD4oXG4gICAgICBgL2FwaS92MS9wcm9qZWN0cy8ke2lkZW50aWZpZXIocHJvamVjdElkKX0vZmx5L3BhdGNoLXByb3Bvc2Fscy8ke2lkZW50aWZpZXIocHJvcG9zYWxJZCl9L3Jldmlld2AsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgIHJldmlld19zaGEyNTY6IGRpZ2VzdElkZW50aWZpZXIoZGlnZXN0KSxcbiAgICAgICAgICBkZWNpc2lvbixcbiAgICAgICAgfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgYXBwbHlGbHlQYXRjaChwcm9qZWN0SWQ6IHN0cmluZywgcHJvcG9zYWxJZDogc3RyaW5nLCBkaWdlc3Q6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxGbHlXb3Jrc3BhY2VNYW5pZmVzdD4oXG4gICAgICBgL2FwaS92MS9wcm9qZWN0cy8ke2lkZW50aWZpZXIocHJvamVjdElkKX0vZmx5L3BhdGNoLXByb3Bvc2Fscy8ke2lkZW50aWZpZXIocHJvcG9zYWxJZCl9L2FwcGx5YCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IHJldmlld19zaGEyNTY6IGRpZ2VzdElkZW50aWZpZXIoZGlnZXN0KSB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICBmbHlSZXBvc2l0b3J5VGVzdHMocHJvamVjdElkOiBzdHJpbmcsIHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHsgaXRlbXM6IEZseVJlcG9zaXRvcnlUZXN0W10gfT4oXG4gICAgICBgL2FwaS92MS9wcm9qZWN0cy8ke2lkZW50aWZpZXIocHJvamVjdElkKX0vZmx5L3Rlc3RzYCxcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBmbHlSZXBvc2l0b3J5VGVzdChcbiAgICBwcm9qZWN0SWQ6IHN0cmluZyxcbiAgICBleGVjdXRpb25JZDogc3RyaW5nLFxuICAgIHNpZ25hbD86IEFib3J0U2lnbmFsLFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248Rmx5UmVwb3NpdG9yeVRlc3Q+KFxuICAgICAgYC9hcGkvdjEvcHJvamVjdHMvJHtpZGVudGlmaWVyKHByb2plY3RJZCl9L2ZseS90ZXN0cy8ke2lkZW50aWZpZXIoZXhlY3V0aW9uSWQpfWAsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gIH0sXG5cbiAgcnVuRmx5UmVwb3NpdG9yeVRlc3RzKFxuICAgIHByb2plY3RJZDogc3RyaW5nLFxuICAgIHJldmlzaW9uOiBudW1iZXIsXG4gICAga2V5OiBzdHJpbmcsXG4gICAgcHJvcG9zYWxJZD86IHN0cmluZyxcbiAgICBvcHRpb25zPzogRmx5VGVzdE9wdGlvbnMsXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxGbHlUZXN0QWRtaXNzaW9uPihcbiAgICAgIGAvYXBpL3YxL3Byb2plY3RzLyR7aWRlbnRpZmllcihwcm9qZWN0SWQpfS9mbHkvdGVzdHNgLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7XG4gICAgICAgICAgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsXG4gICAgICAgICAgXCJJZGVtcG90ZW5jeS1LZXlcIjogY29kZVJldmlld1JlcXVlc3RLZXkoa2V5KSxcbiAgICAgICAgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgIGV4cGVjdGVkX3JldmlzaW9uOiByZXZpc2lvbixcbiAgICAgICAgICAuLi4ocHJvcG9zYWxJZCA/IHsgcGF0Y2hfcHJvcG9zYWxfaWQ6IGlkZW50aWZpZXIocHJvcG9zYWxJZCkgfSA6IHt9KSxcbiAgICAgICAgICAuLi4ob3B0aW9uc1xuICAgICAgICAgICAgPyB7XG4gICAgICAgICAgICAgICAgcHJvZmlsZTogb3B0aW9ucy5wcm9maWxlLFxuICAgICAgICAgICAgICAgIC4uLihvcHRpb25zLmNhc2VfbWFuaWZlc3RfcGF0aFxuICAgICAgICAgICAgICAgICAgPyB7IGNhc2VfbWFuaWZlc3RfcGF0aDogb3B0aW9ucy5jYXNlX21hbmlmZXN0X3BhdGggfVxuICAgICAgICAgICAgICAgICAgOiB7fSksXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIDoge30pLFxuICAgICAgICB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICBjYW5jZWxGbHlSZXBvc2l0b3J5VGVzdChwcm9qZWN0SWQ6IHN0cmluZywgZXhlY3V0aW9uSWQ6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxGbHlSZXBvc2l0b3J5VGVzdD4oXG4gICAgICBgL2FwaS92MS9wcm9qZWN0cy8ke2lkZW50aWZpZXIocHJvamVjdElkKX0vZmx5L3Rlc3RzLyR7aWRlbnRpZmllcihleGVjdXRpb25JZCl9YCxcbiAgICAgIHsgbWV0aG9kOiBcIkRFTEVURVwiIH0sXG4gICAgKTtcbiAgfSxcblxuICBnZW5lcmF0ZUZseVJlcGFpcihwcm9qZWN0SWQ6IHN0cmluZywgZXhlY3V0aW9uSWQ6IHN0cmluZywga2V5OiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldXG4gICAgICAucmVzcG9uc2UoXG4gICAgICAgIGAvYXBpL3YxL3Byb2plY3RzLyR7aWRlbnRpZmllcihwcm9qZWN0SWQpfS9mbHkvdGVzdHMvJHtpZGVudGlmaWVyKGV4ZWN1dGlvbklkKX0vcmVwYWlyYCxcbiAgICAgICAge1xuICAgICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgICAgaGVhZGVyczogeyBcIklkZW1wb3RlbmN5LUtleVwiOiBjb2RlUmV2aWV3UmVxdWVzdEtleShrZXkpIH0sXG4gICAgICAgIH0sXG4gICAgICAgIDc1MDAwLFxuICAgICAgKVxuICAgICAgLnRoZW4oKHJlc3BvbnNlKSA9PiByZXNwb25zZS5qc29uKCkgYXMgUHJvbWlzZTxGbHlQYXRjaFByb3Bvc2FsPik7XG4gIH0sXG59IHNhdGlzZmllcyBUaGlzVHlwZTxFbmRwb2ludENvbnRleHQ+O1xuIiwgImltcG9ydCB7IHRyYW5zcG9ydEtleSwgdHlwZSBFbmRwb2ludENvbnRleHQgfSBmcm9tIFwiLi4vdHJhbnNwb3J0XCI7XG5pbXBvcnQgeyBpZGVudGlmaWVyIH0gZnJvbSBcIi4uL3ZhbGlkYXRpb25cIjtcbmltcG9ydCB0eXBlIHtcbiAgR2l0SHViU3RhdHVzLFxuICBHaXRIdWJSZXBvc2l0b3J5LFxuICBHaXRIdWJJbnN0YWxsYXRpb24sXG4gIEdpdEh1YlJlcG9zaXRvcnlCaW5kaW5nLFxuICBHaXRIdWJSZXBvc2l0b3J5VHJlZSxcbiAgR2l0SHViUmVwb3NpdG9yeUZpbGUsXG59IGZyb20gXCIuLi9mbHktdHlwZXNcIjtcblxuZXhwb3J0IGNvbnN0IGdpdGh1YkVuZHBvaW50cyA9IHtcbiAgZ2l0aHViU3RhdHVzKHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEdpdEh1YlN0YXR1cz4oXCIvYXBpL3YxL2dpdGh1Yi9zdGF0dXNcIiwge1xuICAgICAgc2lnbmFsLFxuICAgIH0pO1xuICB9LFxuXG4gIGdpdGh1YlN0YXJ0KHByb2plY3RJZDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIGF1dGhvcml6YXRpb25fdXJsOiBzdHJpbmc7XG4gICAgICBleHBpcmVzX2luX3NlY29uZHM6IG51bWJlcjtcbiAgICB9PihgL2FwaS92MS9wcm9qZWN0cy8ke2lkZW50aWZpZXIocHJvamVjdElkKX0vZ2l0aHViL2Nvbm5lY3Qvc3RhcnRgLCB7XG4gICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgIH0pO1xuICB9LFxuXG4gIGdpdGh1YkZpbmlzaE9BdXRoKGNvZGU6IHN0cmluZywgc3RhdGU6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICBnaXRodWJfbG9naW46IHN0cmluZztcbiAgICAgIGdpdGh1Yl91c2VyX2lkOiBudW1iZXI7XG4gICAgICBpbnN0YWxsX3VybDogc3RyaW5nO1xuICAgICAgc3RhdGU6IHN0cmluZztcbiAgICAgIGV4cGlyZXNfaW5fc2Vjb25kczogbnVtYmVyO1xuICAgIH0+KFwiL2FwaS92MS9naXRodWIvY29ubmVjdC9maW5pc2hcIiwge1xuICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgY29kZSwgc3RhdGUgfSksXG4gICAgfSk7XG4gIH0sXG5cbiAgZ2l0aHViQ29tcGxldGVJbnN0YWxsKHN0YXRlOiBzdHJpbmcsIGluc3RhbGxhdGlvbklkOiBudW1iZXIpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgcHJvamVjdF9pZDogc3RyaW5nO1xuICAgICAgaW5zdGFsbGF0aW9uOiBHaXRIdWJJbnN0YWxsYXRpb247XG4gICAgICByZXBvc2l0b3JpZXM6IEdpdEh1YlJlcG9zaXRvcnlbXTtcbiAgICB9PihcIi9hcGkvdjEvZ2l0aHViL2Nvbm5lY3QvY29tcGxldGVcIiwge1xuICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgc3RhdGUsIGluc3RhbGxhdGlvbl9pZDogaW5zdGFsbGF0aW9uSWQgfSksXG4gICAgfSk7XG4gIH0sXG5cbiAgZ2l0aHViSW5zdGFsbGF0aW9ucyhzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7IGl0ZW1zOiBHaXRIdWJJbnN0YWxsYXRpb25bXSB9PihcbiAgICAgIFwiL2FwaS92MS9naXRodWIvaW5zdGFsbGF0aW9uc1wiLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICApO1xuICB9LFxuXG4gIGdpdGh1YlJlcG9zaXRvcmllcyhpbnN0YWxsYXRpb25SZWNvcmRJZDogc3RyaW5nLCBzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICBpbnN0YWxsYXRpb246IHN0cmluZztcbiAgICAgIHJlcG9zaXRvcmllczogR2l0SHViUmVwb3NpdG9yeVtdO1xuICAgIH0+KFxuICAgICAgYC9hcGkvdjEvZ2l0aHViL2luc3RhbGxhdGlvbnMvJHtpZGVudGlmaWVyKGluc3RhbGxhdGlvblJlY29yZElkKX0vcmVwb3NpdG9yaWVzYCxcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBnaXRodWJSZXBvc2l0b3J5KHByb2plY3RJZDogc3RyaW5nLCBzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICByZXBvc2l0b3J5OiBHaXRIdWJSZXBvc2l0b3J5QmluZGluZyB8IG51bGw7XG4gICAgfT4oYC9hcGkvdjEvcHJvamVjdHMvJHtpZGVudGlmaWVyKHByb2plY3RJZCl9L2dpdGh1Yi9yZXBvc2l0b3J5YCwge1xuICAgICAgc2lnbmFsLFxuICAgIH0pO1xuICB9LFxuXG4gIGdpdGh1YkJpbmRSZXBvc2l0b3J5KFxuICAgIHByb2plY3RJZDogc3RyaW5nLFxuICAgIGluc3RhbGxhdGlvblJlY29yZElkOiBzdHJpbmcsXG4gICAgcmVwb3NpdG9yeUlkOiBudW1iZXIsXG4gICAgZXhwZWN0ZWRSZXZpc2lvbjogbnVtYmVyLFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248R2l0SHViUmVwb3NpdG9yeUJpbmRpbmc+KFxuICAgICAgYC9hcGkvdjEvcHJvamVjdHMvJHtpZGVudGlmaWVyKHByb2plY3RJZCl9L2dpdGh1Yi9yZXBvc2l0b3J5YCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBVVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHtcbiAgICAgICAgICBpbnN0YWxsYXRpb25fcmVjb3JkX2lkOiBpZGVudGlmaWVyKGluc3RhbGxhdGlvblJlY29yZElkKSxcbiAgICAgICAgICByZXBvc2l0b3J5X2lkOiByZXBvc2l0b3J5SWQsXG4gICAgICAgICAgZXhwZWN0ZWRfcmV2aXNpb246IGV4cGVjdGVkUmV2aXNpb24sXG4gICAgICAgIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIGdpdGh1YkRpc2Nvbm5lY3RSZXBvc2l0b3J5KHByb2plY3RJZDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHsgbWVzc2FnZTogc3RyaW5nIH0+KFxuICAgICAgYC9hcGkvdjEvcHJvamVjdHMvJHtpZGVudGlmaWVyKHByb2plY3RJZCl9L2dpdGh1Yi9yZXBvc2l0b3J5YCxcbiAgICAgIHsgbWV0aG9kOiBcIkRFTEVURVwiIH0sXG4gICAgKTtcbiAgfSxcblxuICBnaXRodWJEaXNjb25uZWN0SW5zdGFsbGF0aW9uKGluc3RhbGxhdGlvblJlY29yZElkOiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248eyBtZXNzYWdlOiBzdHJpbmcgfT4oXG4gICAgICBgL2FwaS92MS9naXRodWIvaW5zdGFsbGF0aW9ucy8ke2lkZW50aWZpZXIoaW5zdGFsbGF0aW9uUmVjb3JkSWQpfWAsXG4gICAgICB7IG1ldGhvZDogXCJERUxFVEVcIiB9LFxuICAgICk7XG4gIH0sXG5cbiAgZ2l0aHViUmVwb3NpdG9yeVRyZWUocHJvamVjdElkOiBzdHJpbmcsIHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEdpdEh1YlJlcG9zaXRvcnlUcmVlPihcbiAgICAgIGAvYXBpL3YxL3Byb2plY3RzLyR7aWRlbnRpZmllcihwcm9qZWN0SWQpfS9naXRodWIvcmVwb3NpdG9yeS90cmVlYCxcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBnaXRodWJSZXBvc2l0b3J5RmlsZShcbiAgICBwcm9qZWN0SWQ6IHN0cmluZyxcbiAgICBwYXRoOiBzdHJpbmcsXG4gICAgY29tbWl0U2hhOiBzdHJpbmcsXG4gICAgc2lnbmFsPzogQWJvcnRTaWduYWwsXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxHaXRIdWJSZXBvc2l0b3J5RmlsZT4oXG4gICAgICBgL2FwaS92MS9wcm9qZWN0cy8ke2lkZW50aWZpZXIocHJvamVjdElkKX0vZ2l0aHViL3JlcG9zaXRvcnkvZmlsZT9wYXRoPSR7ZW5jb2RlVVJJQ29tcG9uZW50KHBhdGgpfSZjb21taXRfc2hhPSR7ZW5jb2RlVVJJQ29tcG9uZW50KGNvbW1pdFNoYSl9YCxcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcbn0gc2F0aXNmaWVzIFRoaXNUeXBlPEVuZHBvaW50Q29udGV4dD47XG4iLCAiaW1wb3J0IHsgdHJhbnNwb3J0S2V5LCB0eXBlIEVuZHBvaW50Q29udGV4dCB9IGZyb20gXCIuLi90cmFuc3BvcnRcIjtcbmltcG9ydCB7IGlkZW50aWZpZXIgfSBmcm9tIFwiLi4vdmFsaWRhdGlvblwiO1xuaW1wb3J0IHR5cGUgeyBDb25uZWN0ZWRBY2NvdW50IH0gZnJvbSBcIi4uL3dvcmstdHlwZXNcIjtcbmltcG9ydCB0eXBlIHtcbiAgQ29ubmVjdG9yUmVhZEdyYW50LFxuICBDb25uZWN0b3JSZWFkU3Vic2NyaXB0aW9uLFxufSBmcm9tIFwiLi4vYWdlbnQtdHlwZXNcIjtcblxuZXhwb3J0IGNvbnN0IGNvbm5lY3Rpb25zRW5kcG9pbnRzID0ge1xuICBjb25uZWN0aW9ucyhzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICBlbmFibGVkOiBib29sZWFuO1xuICAgICAgcmVhZHNfZW5hYmxlZDogYm9vbGVhbjtcbiAgICAgIHJlbWluZGVyc19lbmFibGVkOiBib29sZWFuO1xuICAgICAgZG9jdW1lbnRfc2hhcmluZ19lbmFibGVkOiBib29sZWFuO1xuICAgICAgdGhyZWFkaW5nX2VuYWJsZWQ6IGJvb2xlYW47XG4gICAgICBzb2NpYWxfcHVibGlzaGluZ19lbmFibGVkOiBib29sZWFuO1xuICAgICAgcGVyc29uYWxfdHJhbnNhY3Rpb25zX2VuYWJsZWQ6IGJvb2xlYW47XG4gICAgICByZXN0YXVyYW50X3Jlc2VydmF0aW9uc19lbmFibGVkOiBib29sZWFuO1xuICAgICAgdHJhbnNhY3Rpb25fb3BlcmF0aW9ucz86IHN0cmluZ1tdO1xuICAgICAgY29ubmVjdGlvbnM6IENvbm5lY3RlZEFjY291bnRbXTtcbiAgICB9PihcIi9hcGkvdjEvY29ubmVjdGlvbnNcIiwgeyBzaWduYWwgfSk7XG4gIH0sXG5cbiAgY29ubmVjdEdvb2dsZShcbiAgICBjYXBhYmlsaXR5OiBcImVtYWlsXCIgfCBcImNhbGVuZGFyXCIgfCBcImRyaXZlXCIgfCBcImVtYWlsX3JlYWRcIiB8IFwiY2FsZW5kYXJfcmVhZFwiLFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgYXV0aG9yaXphdGlvbl91cmw6IHN0cmluZztcbiAgICAgIHN0YXRlOiBzdHJpbmc7XG4gICAgfT4oXCIvYXBpL3YxL2Nvbm5lY3Rpb25zL2dvb2dsZS9zdGFydFwiLCB7XG4gICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBjYXBhYmlsaXR5IH0pLFxuICAgIH0pO1xuICB9LFxuXG4gIGZpbmlzaEdvb2dsZShjb2RlOiBzdHJpbmcsIHN0YXRlOiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldXG4gICAgICAucmVzcG9uc2UoXG4gICAgICAgIFwiL2FwaS92MS9jb25uZWN0aW9ucy9nb29nbGUvZmluaXNoXCIsXG4gICAgICAgIHtcbiAgICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IGNvZGUsIHN0YXRlIH0pLFxuICAgICAgICB9LFxuICAgICAgICA0NTAwMCxcbiAgICAgIClcbiAgICAgIC50aGVuKChyZXNwb25zZSkgPT4gcmVzcG9uc2UuanNvbigpIGFzIFByb21pc2U8Q29ubmVjdGVkQWNjb3VudD4pO1xuICB9LFxuXG4gIGNvbm5lY3RNaWNyb3NvZnQoXG4gICAgY2FwYWJpbGl0eTogXCJlbWFpbFwiIHwgXCJjYWxlbmRhclwiIHwgXCJlbWFpbF9yZWFkXCIgfCBcImNhbGVuZGFyX3JlYWRcIixcbiAgKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIGF1dGhvcml6YXRpb25fdXJsOiBzdHJpbmc7XG4gICAgICBzdGF0ZTogc3RyaW5nO1xuICAgIH0+KFwiL2FwaS92MS9jb25uZWN0aW9ucy9taWNyb3NvZnQvc3RhcnRcIiwge1xuICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgY2FwYWJpbGl0eSB9KSxcbiAgICB9KTtcbiAgfSxcblxuICBmaW5pc2hNaWNyb3NvZnQoY29kZTogc3RyaW5nLCBzdGF0ZTogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XVxuICAgICAgLnJlc3BvbnNlKFxuICAgICAgICBcIi9hcGkvdjEvY29ubmVjdGlvbnMvbWljcm9zb2Z0L2ZpbmlzaFwiLFxuICAgICAgICB7XG4gICAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBjb2RlLCBzdGF0ZSB9KSxcbiAgICAgICAgfSxcbiAgICAgICAgNDUwMDAsXG4gICAgICApXG4gICAgICAudGhlbigocmVzcG9uc2UpID0+IHJlc3BvbnNlLmpzb24oKSBhcyBQcm9taXNlPENvbm5lY3RlZEFjY291bnQ+KTtcbiAgfSxcblxuICBjb25uZWN0TGlua2VkSW4oKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIGF1dGhvcml6YXRpb25fdXJsOiBzdHJpbmc7XG4gICAgICBzdGF0ZTogc3RyaW5nO1xuICAgIH0+KFwiL2FwaS92MS9jb25uZWN0aW9ucy9saW5rZWRpbi9zdGFydFwiLCB7XG4gICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBjYXBhYmlsaXR5OiBcInNvY2lhbFwiIH0pLFxuICAgIH0pO1xuICB9LFxuXG4gIGZpbmlzaExpbmtlZEluKGNvZGU6IHN0cmluZywgc3RhdGU6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV1cbiAgICAgIC5yZXNwb25zZShcbiAgICAgICAgXCIvYXBpL3YxL2Nvbm5lY3Rpb25zL2xpbmtlZGluL2ZpbmlzaFwiLFxuICAgICAgICB7XG4gICAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBjb2RlLCBzdGF0ZSB9KSxcbiAgICAgICAgfSxcbiAgICAgICAgNDUwMDAsXG4gICAgICApXG4gICAgICAudGhlbigocmVzcG9uc2UpID0+IHJlc3BvbnNlLmpzb24oKSBhcyBQcm9taXNlPENvbm5lY3RlZEFjY291bnQ+KTtcbiAgfSxcblxuICBkaXNjb25uZWN0KGlkOiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248eyBtZXNzYWdlOiBzdHJpbmcgfT4oXG4gICAgICBgL2FwaS92MS9jb25uZWN0aW9ucy8ke2lkZW50aWZpZXIoaWQpfWAsXG4gICAgICB7IG1ldGhvZDogXCJERUxFVEVcIiB9LFxuICAgICk7XG4gIH0sXG5cbiAgY29ubmVjdG9yUmVhZEdyYW50cyhzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICBlbmFibGVkOiBib29sZWFuO1xuICAgICAgZ3JhbnRzOiBDb25uZWN0b3JSZWFkR3JhbnRbXTtcbiAgICB9PihcIi9hcGkvdjEvY29ubmVjdG9yLXJlYWQtZ3JhbnRzXCIsIHsgc2lnbmFsIH0pO1xuICB9LFxuXG4gIGNyZWF0ZUNvbm5lY3RvclJlYWRHcmFudChcbiAgICBjb25uZWN0aW9uSWQ6IHN0cmluZyxcbiAgICBleHBpcmVzQXQ6IHN0cmluZyxcbiAgICBrZXk6IHN0cmluZyxcbiAgKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPENvbm5lY3RvclJlYWRHcmFudD4oXG4gICAgICBcIi9hcGkvdjEvY29ubmVjdG9yLXJlYWQtZ3JhbnRzXCIsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsIFwiSWRlbXBvdGVuY3ktS2V5XCI6IGtleSB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgICAgY29ubmVjdGlvbl9pZDogaWRlbnRpZmllcihjb25uZWN0aW9uSWQpLFxuICAgICAgICAgIHB1cnBvc2U6IFwiYWdlbnRfY29udGV4dFwiLFxuICAgICAgICAgIGRlc3RpbmF0aW9uOiBcInBsYW5uZXJfY29udGV4dFwiLFxuICAgICAgICAgIGV4cGlyZXNfYXQ6IGV4cGlyZXNBdCxcbiAgICAgICAgfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgcmV2b2tlQ29ubmVjdG9yUmVhZEdyYW50KGlkOiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248Q29ubmVjdG9yUmVhZEdyYW50PihcbiAgICAgIGAvYXBpL3YxL2Nvbm5lY3Rvci1yZWFkLWdyYW50cy8ke2lkZW50aWZpZXIoaWQpfWAsXG4gICAgICB7IG1ldGhvZDogXCJERUxFVEVcIiB9LFxuICAgICk7XG4gIH0sXG5cbiAgc3luY0Nvbm5lY3RvclJlYWRHcmFudChpZDogc3RyaW5nLCBmb3JjZUZ1bGwgPSBmYWxzZSkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV1cbiAgICAgIC5yZXNwb25zZShcbiAgICAgICAgYC9hcGkvdjEvY29ubmVjdG9yLXJlYWQtZ3JhbnRzLyR7aWRlbnRpZmllcihpZCl9L3N5bmNgLFxuICAgICAgICB7XG4gICAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBmb3JjZV9mdWxsOiBmb3JjZUZ1bGwsIG1heF9pdGVtczogMzAgfSksXG4gICAgICAgIH0sXG4gICAgICAgIDY1MDAwLFxuICAgICAgKVxuICAgICAgLnRoZW4oXG4gICAgICAgIChyZXNwb25zZSkgPT5cbiAgICAgICAgICByZXNwb25zZS5qc29uKCkgYXMgUHJvbWlzZTx7XG4gICAgICAgICAgICBncmFudF9pZDogc3RyaW5nO1xuICAgICAgICAgICAgaW5zZXJ0ZWQ6IG51bWJlcjtcbiAgICAgICAgICAgIHVwZGF0ZWQ6IG51bWJlcjtcbiAgICAgICAgICAgIGRlbGV0ZWQ6IG51bWJlcjtcbiAgICAgICAgICAgIGlnbm9yZWQ6IG51bWJlcjtcbiAgICAgICAgICAgIGN1cnNvcl9yZWNvdmVyZWQ6IGJvb2xlYW47XG4gICAgICAgICAgfT4sXG4gICAgICApO1xuICB9LFxuXG4gIHN1YnNjcmliZUNvbm5lY3RvclJlYWRHcmFudChpZDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPENvbm5lY3RvclJlYWRTdWJzY3JpcHRpb24+KFxuICAgICAgYC9hcGkvdjEvY29ubmVjdG9yLXJlYWQtZ3JhbnRzLyR7aWRlbnRpZmllcihpZCl9L3N1YnNjcmliZWAsXG4gICAgICB7IG1ldGhvZDogXCJQT1NUXCIgfSxcbiAgICApO1xuICB9LFxuXG4gIGNvbm5lY3RvclJlYWRTdWJzY3JpcHRpb24oaWQ6IHN0cmluZywgc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgc3Vic2NyaXB0aW9uOiBDb25uZWN0b3JSZWFkU3Vic2NyaXB0aW9uIHwgbnVsbDtcbiAgICB9PihgL2FwaS92MS9jb25uZWN0b3ItcmVhZC1ncmFudHMvJHtpZGVudGlmaWVyKGlkKX0vc3Vic2NyaXB0aW9uYCwge1xuICAgICAgc2lnbmFsLFxuICAgIH0pO1xuICB9LFxufSBzYXRpc2ZpZXMgVGhpc1R5cGU8RW5kcG9pbnRDb250ZXh0PjtcbiIsICJpbXBvcnQgeyB0cmFuc3BvcnRLZXksIHR5cGUgRW5kcG9pbnRDb250ZXh0IH0gZnJvbSBcIi4uL3RyYW5zcG9ydFwiO1xuaW1wb3J0IHsgaWRlbnRpZmllciB9IGZyb20gXCIuLi92YWxpZGF0aW9uXCI7XG5pbXBvcnQgdHlwZSB7XG4gIEJyb3dzZXJTZXNzaW9uLFxuICBCcm93c2VyQ29tbWFuZCxcbiAgQnJvd3NlckZvcm1GaWVsZCxcbn0gZnJvbSBcIi4uL2FnZW50LXR5cGVzXCI7XG5cbmV4cG9ydCBjb25zdCBicm93c2VyRW5kcG9pbnRzID0ge1xuICBicm93c2VyU2Vzc2lvbnMoc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgZW5hYmxlZDogYm9vbGVhbjtcbiAgICAgIHNlc3Npb25zOiBCcm93c2VyU2Vzc2lvbltdO1xuICAgIH0+KFwiL2FwaS92MS9icm93c2VyLXNlc3Npb25zXCIsIHsgc2lnbmFsIH0pO1xuICB9LFxuXG4gIGJyb3dzZXJTZXNzaW9uKGlkOiBzdHJpbmcsIHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEJyb3dzZXJTZXNzaW9uPihcbiAgICAgIGAvYXBpL3YxL2Jyb3dzZXItc2Vzc2lvbnMvJHtpZGVudGlmaWVyKGlkKX1gLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICApO1xuICB9LFxuXG4gIGNyZWF0ZUJyb3dzZXJTZXNzaW9uKFxuICAgIHB1cnBvc2U6IFwicmVzZWFyY2hcIiB8IFwiZm9ybV9wcmVwYXJlXCIsXG4gICAgc3RhcnRVcmw6IHN0cmluZyxcbiAgICBrZXk6IHN0cmluZyxcbiAgKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEJyb3dzZXJTZXNzaW9uPihcIi9hcGkvdjEvYnJvd3Nlci1zZXNzaW9uc1wiLCB7XG4gICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiwgXCJJZGVtcG90ZW5jeS1LZXlcIjoga2V5IH0sXG4gICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IHB1cnBvc2UsIHN0YXJ0X3VybDogc3RhcnRVcmwgfSksXG4gICAgfSk7XG4gIH0sXG5cbiAgYnJvd3NlckNvbW1hbmRzKGlkOiBzdHJpbmcsIHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHsgY29tbWFuZHM6IEJyb3dzZXJDb21tYW5kW10gfT4oXG4gICAgICBgL2FwaS92MS9icm93c2VyLXNlc3Npb25zLyR7aWRlbnRpZmllcihpZCl9L2NvbW1hbmRzYCxcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBuYXZpZ2F0ZUJyb3dzZXIoaWQ6IHN0cmluZywgdXJsOiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248QnJvd3NlckNvbW1hbmQ+KFxuICAgICAgYC9hcGkvdjEvYnJvd3Nlci1zZXNzaW9ucy8ke2lkZW50aWZpZXIoaWQpfS9uYXZpZ2F0ZWAsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyB1cmwgfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgcHJlcGFyZUJyb3dzZXJGb3JtKGlkOiBzdHJpbmcsIHVybDogc3RyaW5nLCBmaWVsZHM6IEJyb3dzZXJGb3JtRmllbGRbXSkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxCcm93c2VyQ29tbWFuZD4oXG4gICAgICBgL2FwaS92MS9icm93c2VyLXNlc3Npb25zLyR7aWRlbnRpZmllcihpZCl9L3ByZXBhcmUtZm9ybWAsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyB1cmwsIGZpZWxkcyB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICByZXF1ZXN0QnJvd3NlclRha2VvdmVyKFxuICAgIGlkOiBzdHJpbmcsXG4gICAgcmVhc29uOiBcImxvZ2luXCIgfCBcIm1mYVwiIHwgXCJjYXB0Y2hhXCIgfCBcIndlYmF1dGhuXCIgfCBcInNlbnNpdGl2ZV9pbnB1dFwiLFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248QnJvd3NlclNlc3Npb24+KFxuICAgICAgYC9hcGkvdjEvYnJvd3Nlci1zZXNzaW9ucy8ke2lkZW50aWZpZXIoaWQpfS90YWtlb3ZlcmAsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyByZWFzb24gfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgcHJlcGFyZUJyb3dzZXJUYWtlb3ZlcklucHV0KFxuICAgIGlkOiBzdHJpbmcsXG4gICAgaW5wdXQ6IHtcbiAgICAgIGJ5OiBcImxhYmVsXCIgfCBcIm5hbWVcIjtcbiAgICAgIGZpZWxkOiBzdHJpbmc7XG4gICAgICB2YWx1ZTogc3RyaW5nO1xuICAgICAgc3VibWl0OiBib29sZWFuO1xuICAgIH0sXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxCcm93c2VyQ29tbWFuZD4oXG4gICAgICBgL2FwaS92MS9icm93c2VyLXNlc3Npb25zLyR7aWRlbnRpZmllcihpZCl9L3Rha2VvdmVyLWlucHV0YCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeShpbnB1dCksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgcmVxdWVzdEJyb3dzZXJUYWtlb3ZlckZyYW1lKGlkOiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248QnJvd3NlckNvbW1hbmQ+KFxuICAgICAgYC9hcGkvdjEvYnJvd3Nlci1zZXNzaW9ucy8ke2lkZW50aWZpZXIoaWQpfS90YWtlb3Zlci1mcmFtZWAsXG4gICAgICB7IG1ldGhvZDogXCJQT1NUXCIgfSxcbiAgICApO1xuICB9LFxuXG4gIGJyb3dzZXJUYWtlb3ZlckZyYW1lKGlkOiBzdHJpbmcsIHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XVxuICAgICAgLnJlc3BvbnNlKGAvYXBpL3YxL2Jyb3dzZXItc2Vzc2lvbnMvJHtpZGVudGlmaWVyKGlkKX0vdGFrZW92ZXItZnJhbWVgLCB7XG4gICAgICAgIHNpZ25hbCxcbiAgICAgIH0pXG4gICAgICAudGhlbigocmVzcG9uc2UpID0+IHJlc3BvbnNlLmJsb2IoKSk7XG4gIH0sXG5cbiAgaW50ZXJhY3RCcm93c2VyVGFrZW92ZXIoXG4gICAgaWQ6IHN0cmluZyxcbiAgICBpbnB1dDoge1xuICAgICAgZnJhbWVfdmVyc2lvbjogbnVtYmVyO1xuICAgICAga2luZDogXCJjbGlja1wiIHwgXCJrZXlcIjtcbiAgICAgIHg/OiBudW1iZXI7XG4gICAgICB5PzogbnVtYmVyO1xuICAgICAga2V5PzpcbiAgICAgICAgXCJUYWJcIiB8IFwiRXNjYXBlXCIgfCBcIkFycm93VXBcIiB8IFwiQXJyb3dEb3duXCIgfCBcIkFycm93TGVmdFwiIHwgXCJBcnJvd1JpZ2h0XCI7XG4gICAgfSxcbiAgKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEJyb3dzZXJDb21tYW5kPihcbiAgICAgIGAvYXBpL3YxL2Jyb3dzZXItc2Vzc2lvbnMvJHtpZGVudGlmaWVyKGlkKX0vdGFrZW92ZXItaW50ZXJhY3Rpb25gLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KGlucHV0KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICByZXN1bWVCcm93c2VyKGlkOiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248QnJvd3NlclNlc3Npb24+KFxuICAgICAgYC9hcGkvdjEvYnJvd3Nlci1zZXNzaW9ucy8ke2lkZW50aWZpZXIoaWQpfS9yZXN1bWVgLFxuICAgICAgeyBtZXRob2Q6IFwiUE9TVFwiIH0sXG4gICAgKTtcbiAgfSxcblxuICBjYW5jZWxCcm93c2VyKGlkOiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248QnJvd3NlclNlc3Npb24+KFxuICAgICAgYC9hcGkvdjEvYnJvd3Nlci1zZXNzaW9ucy8ke2lkZW50aWZpZXIoaWQpfWAsXG4gICAgICB7IG1ldGhvZDogXCJERUxFVEVcIiB9LFxuICAgICk7XG4gIH0sXG59IHNhdGlzZmllcyBUaGlzVHlwZTxFbmRwb2ludENvbnRleHQ+O1xuIiwgImltcG9ydCB7IHRyYW5zcG9ydEtleSwgdHlwZSBFbmRwb2ludENvbnRleHQgfSBmcm9tIFwiLi4vdHJhbnNwb3J0XCI7XG5pbXBvcnQgeyBpZGVudGlmaWVyIH0gZnJvbSBcIi4uL3ZhbGlkYXRpb25cIjtcbmltcG9ydCB0eXBlIHtcbiAgU2FuZGJveFB1cnBvc2UsXG4gIFNhbmRib3hFeGVjdXRpb24sXG4gIFNhbmRib3hTZXNzaW9uLFxuICBTYW5kYm94UHJldmlldyxcbn0gZnJvbSBcIi4uL2FnZW50LXR5cGVzXCI7XG5cbmV4cG9ydCBjb25zdCBzYW5kYm94RW5kcG9pbnRzID0ge1xuICBzYW5kYm94U2Vzc2lvbnMoc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgZW5hYmxlZDogYm9vbGVhbjtcbiAgICAgIHNlc3Npb25zOiBTYW5kYm94U2Vzc2lvbltdO1xuICAgIH0+KFwiL2FwaS92MS9zYW5kYm94LXNlc3Npb25zXCIsIHsgc2lnbmFsIH0pO1xuICB9LFxuXG4gIHNhbmRib3hTZXNzaW9uKGlkOiBzdHJpbmcsIHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPFNhbmRib3hTZXNzaW9uPihcbiAgICAgIGAvYXBpL3YxL3NhbmRib3gtc2Vzc2lvbnMvJHtpZGVudGlmaWVyKGlkKX1gLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICApO1xuICB9LFxuXG4gIGNyZWF0ZVNhbmRib3hTZXNzaW9uKHB1cnBvc2U6IFNhbmRib3hQdXJwb3NlLCBrZXk6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxTYW5kYm94U2Vzc2lvbj4oXCIvYXBpL3YxL3NhbmRib3gtc2Vzc2lvbnNcIiwge1xuICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsIFwiSWRlbXBvdGVuY3ktS2V5XCI6IGtleSB9LFxuICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBwdXJwb3NlLCBydW50aW1lOiBcInB5dGhvbjMxMVwiIH0pLFxuICAgIH0pO1xuICB9LFxuXG4gIHNhbmRib3hFeGVjdXRpb25zKGlkOiBzdHJpbmcsIHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHsgZXhlY3V0aW9uczogU2FuZGJveEV4ZWN1dGlvbltdIH0+KFxuICAgICAgYC9hcGkvdjEvc2FuZGJveC1zZXNzaW9ucy8ke2lkZW50aWZpZXIoaWQpfS9leGVjdXRpb25zYCxcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBydW5TYW5kYm94KGlkOiBzdHJpbmcsIHNvdXJjZTogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPFNhbmRib3hFeGVjdXRpb24+KFxuICAgICAgYC9hcGkvdjEvc2FuZGJveC1zZXNzaW9ucy8ke2lkZW50aWZpZXIoaWQpfS9leGVjdXRpb25zYCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IHNvdXJjZSB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICBjYW5jZWxTYW5kYm94KGlkOiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248U2FuZGJveFNlc3Npb24+KFxuICAgICAgYC9hcGkvdjEvc2FuZGJveC1zZXNzaW9ucy8ke2lkZW50aWZpZXIoaWQpfWAsXG4gICAgICB7IG1ldGhvZDogXCJERUxFVEVcIiB9LFxuICAgICk7XG4gIH0sXG5cbiAgc2FuZGJveFByZXZpZXcoaWQ6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxTYW5kYm94UHJldmlldz4oXG4gICAgICBgL2FwaS92MS9zYW5kYm94LWFydGlmYWN0cy8ke2lkZW50aWZpZXIoaWQpfS9wcmV2aWV3LXVybGAsXG4gICAgKTtcbiAgfSxcbn0gc2F0aXNmaWVzIFRoaXNUeXBlPEVuZHBvaW50Q29udGV4dD47XG4iLCAiaW1wb3J0IHsgdHJhbnNwb3J0S2V5LCB0eXBlIEVuZHBvaW50Q29udGV4dCB9IGZyb20gXCIuLi90cmFuc3BvcnRcIjtcbmltcG9ydCB7IGlkZW50aWZpZXIgfSBmcm9tIFwiLi4vdmFsaWRhdGlvblwiO1xuaW1wb3J0IHR5cGUgeyBBcnRpZmFjdCwgQWN0aW9uUmVjaXBpZW50LCBBY3Rpb25JbnB1dCB9IGZyb20gXCIuLi93b3JrLXR5cGVzXCI7XG5pbXBvcnQgdHlwZSB7IEV4dGVybmFsQWN0aW9uIH0gZnJvbSBcIi4uL2FnZW50LXR5cGVzXCI7XG5cbmV4cG9ydCBjb25zdCBhY3Rpb25zRW5kcG9pbnRzID0ge1xuICBhY3Rpb25SZWNpcGllbnRzKHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIGVuYWJsZWQ6IGJvb2xlYW47XG4gICAgICByZWNpcGllbnRzOiBBY3Rpb25SZWNpcGllbnRbXTtcbiAgICB9PihcIi9hcGkvdjEvYWN0aW9uLXJlY2lwaWVudHNcIiwgeyBzaWduYWwgfSk7XG4gIH0sXG5cbiAgY3JlYXRlQWN0aW9uUmVjaXBpZW50KG5hbWU6IHN0cmluZywgZW1haWw6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxBY3Rpb25SZWNpcGllbnQ+KFxuICAgICAgXCIvYXBpL3YxL2FjdGlvbi1yZWNpcGllbnRzXCIsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBuYW1lLCBlbWFpbCB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICB1cGRhdGVBY3Rpb25SZWNpcGllbnQoaWQ6IHN0cmluZywgbmFtZTogc3RyaW5nLCBlbWFpbDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEFjdGlvblJlY2lwaWVudD4oXG4gICAgICBgL2FwaS92MS9hY3Rpb24tcmVjaXBpZW50cy8ke2lkZW50aWZpZXIoaWQpfWAsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQVVRcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IG5hbWUsIGVtYWlsIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIGRlbGV0ZUFjdGlvblJlY2lwaWVudChpZDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHsgZGVsZXRlZDogYm9vbGVhbjsgaWQ6IHN0cmluZyB9PihcbiAgICAgIGAvYXBpL3YxL2FjdGlvbi1yZWNpcGllbnRzLyR7aWRlbnRpZmllcihpZCl9YCxcbiAgICAgIHsgbWV0aG9kOiBcIkRFTEVURVwiIH0sXG4gICAgKTtcbiAgfSxcblxuICBhY3Rpb25BcnRpZmFjdHMoc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgYXR0YWNobWVudHNfZW5hYmxlZDogYm9vbGVhbjtcbiAgICAgIGRvY3VtZW50X3NoYXJpbmdfZW5hYmxlZDogYm9vbGVhbjtcbiAgICAgIGFydGlmYWN0czogQXJ0aWZhY3RbXTtcbiAgICB9PihcIi9hcGkvdjEvYXJ0aWZhY3RzXCIsIHsgc2lnbmFsIH0pO1xuICB9LFxuXG4gIGFjdGlvbnMoc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248eyBhY3Rpb25zOiBFeHRlcm5hbEFjdGlvbltdIH0+KFxuICAgICAgXCIvYXBpL3YxL2FjdGlvbnNcIixcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBhY3Rpb24oaWQ6IHN0cmluZywgc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248RXh0ZXJuYWxBY3Rpb24+KFxuICAgICAgYC9hcGkvdjEvYWN0aW9ucy8ke2lkZW50aWZpZXIoaWQpfWAsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gIH0sXG5cbiAgcHJlcGFyZUFjdGlvbihpbnB1dDogQWN0aW9uSW5wdXQsIGtleTogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEV4dGVybmFsQWN0aW9uPihcIi9hcGkvdjEvYWN0aW9uc1wiLCB7XG4gICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiwgXCJJZGVtcG90ZW5jeS1LZXlcIjoga2V5IH0sXG4gICAgICBib2R5OiBKU09OLnN0cmluZ2lmeShpbnB1dCksXG4gICAgfSk7XG4gIH0sXG5cbiAgYXBwcm92ZUFjdGlvbihhY3Rpb246IEV4dGVybmFsQWN0aW9uKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEV4dGVybmFsQWN0aW9uPihcbiAgICAgIGAvYXBpL3YxL2FjdGlvbnMvJHtpZGVudGlmaWVyKGFjdGlvbi5pZCl9L2FwcHJvdmVgLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgcHJldmlld19oYXNoOiBhY3Rpb24ucHJldmlld19oYXNoIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIGNhbmNlbEFjdGlvbihpZDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEV4dGVybmFsQWN0aW9uPihcbiAgICAgIGAvYXBpL3YxL2FjdGlvbnMvJHtpZGVudGlmaWVyKGlkKX0vY2FuY2VsYCxcbiAgICAgIHsgbWV0aG9kOiBcIlBPU1RcIiB9LFxuICAgICk7XG4gIH0sXG5cbiAgcmVjb25jaWxlQWN0aW9uKGlkOiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldXG4gICAgICAucmVzcG9uc2UoXG4gICAgICAgIGAvYXBpL3YxL2FjdGlvbnMvJHtpZGVudGlmaWVyKGlkKX0vcmVjb25jaWxlYCxcbiAgICAgICAgeyBtZXRob2Q6IFwiUE9TVFwiIH0sXG4gICAgICAgIDY1MDAwLFxuICAgICAgKVxuICAgICAgLnRoZW4oKHJlc3BvbnNlKSA9PiByZXNwb25zZS5qc29uKCkgYXMgUHJvbWlzZTxFeHRlcm5hbEFjdGlvbj4pO1xuICB9LFxufSBzYXRpc2ZpZXMgVGhpc1R5cGU8RW5kcG9pbnRDb250ZXh0PjtcbiIsICJpbXBvcnQgeyB0cmFuc3BvcnRLZXksIHR5cGUgRW5kcG9pbnRDb250ZXh0IH0gZnJvbSBcIi4uL3RyYW5zcG9ydFwiO1xuaW1wb3J0IHsgaWRlbnRpZmllciwgZGlnZXN0SWRlbnRpZmllciB9IGZyb20gXCIuLi92YWxpZGF0aW9uXCI7XG5pbXBvcnQgdHlwZSB7IEV4dGVybmFsQWN0aW9uIH0gZnJvbSBcIi4uL2FnZW50LXR5cGVzXCI7XG5pbXBvcnQgdHlwZSB7XG4gIFRyYW5zYWN0aW9uUmVjb3JkLFxuICBUcmFuc2FjdGlvblRlcm1zU25hcHNob3QsXG4gIFRyYW5zYWN0aW9uU3VyZmFjZSxcbiAgVHJhbnNhY3Rpb25FeGVjdXRpb25MaW5rLFxuICBUcmFuc2FjdGlvblJlY29uY2lsaWF0aW9uRXZpZGVuY2UsXG4gIFRyYW5zYWN0aW9uRXhlY3V0aW9uU3VyZmFjZSxcbiAgVHJhbnNhY3Rpb25DcmVhdGUsXG4gIFRyYW5zYWN0aW9uVGVybXNJbnB1dCxcbiAgUmVzdGF1cmFudFJlc2VydmF0aW9uUmVxdWVzdCxcbiAgUmVzdGF1cmFudFJlc2VydmF0aW9uU3VyZmFjZSxcbn0gZnJvbSBcIi4uL3RyYW5zYWN0aW9uLXR5cGVzXCI7XG5cbmV4cG9ydCBjb25zdCB0cmFuc2FjdGlvbnNFbmRwb2ludHMgPSB7XG4gIGNyZWF0ZVJlc3RhdXJhbnRSZXNlcnZhdGlvbihcbiAgICBpbnB1dDogUmVzdGF1cmFudFJlc2VydmF0aW9uUmVxdWVzdCxcbiAgICBrZXk6IHN0cmluZyxcbiAgKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPFJlc3RhdXJhbnRSZXNlcnZhdGlvblN1cmZhY2U+KFxuICAgICAgXCIvYXBpL3YxL3Jlc3RhdXJhbnQtcmVzZXJ2YXRpb25zXCIsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsIFwiSWRlbXBvdGVuY3ktS2V5XCI6IGtleSB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeShpbnB1dCksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgcmVzdGF1cmFudFJlc2VydmF0aW9uKGlkOiBzdHJpbmcsIHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPFJlc3RhdXJhbnRSZXNlcnZhdGlvblN1cmZhY2U+KFxuICAgICAgYC9hcGkvdjEvcmVzdGF1cmFudC1yZXNlcnZhdGlvbnMvJHtpZGVudGlmaWVyKGlkKX1gLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICApO1xuICB9LFxuXG4gIHByZXBhcmVSZXN0YXVyYW50UmVzZXJ2YXRpb25BY3Rpb24oXG4gICAgaWQ6IHN0cmluZyxcbiAgICByZXZpc2lvbjogbnVtYmVyLFxuICAgIHRlcm1zU2hhMjU2OiBzdHJpbmcsXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICB0cmFuc2FjdGlvbjogVHJhbnNhY3Rpb25SZWNvcmQ7XG4gICAgICByZXNlcnZhdGlvbjogUmVzdGF1cmFudFJlc2VydmF0aW9uU3VyZmFjZVtcInJlc2VydmF0aW9uXCJdO1xuICAgICAgYWN0aW9uOiBFeHRlcm5hbEFjdGlvbjtcbiAgICAgIGxpbms6IFRyYW5zYWN0aW9uRXhlY3V0aW9uTGluaztcbiAgICB9PihgL2FwaS92MS9yZXN0YXVyYW50LXJlc2VydmF0aW9ucy8ke2lkZW50aWZpZXIoaWQpfS9wcmVwYXJlLWFjdGlvbmAsIHtcbiAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgIGV4cGVjdGVkX3JldmlzaW9uOiByZXZpc2lvbixcbiAgICAgICAgdGVybXNfc2hhMjU2OiBkaWdlc3RJZGVudGlmaWVyKHRlcm1zU2hhMjU2KSxcbiAgICAgIH0pLFxuICAgIH0pO1xuICB9LFxuXG4gIHRyYW5zYWN0aW9ucyhzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICBlbmFibGVkOiBib29sZWFuO1xuICAgICAgZXhlY3V0aW9uX2F2YWlsYWJsZT86IGJvb2xlYW47XG4gICAgICB0cmFuc2FjdGlvbnM6IFRyYW5zYWN0aW9uUmVjb3JkW107XG4gICAgfT4oXCIvYXBpL3YxL3RyYW5zYWN0aW9uc1wiLCB7IHNpZ25hbCB9KTtcbiAgfSxcblxuICB0cmFuc2FjdGlvbihpZDogc3RyaW5nLCBzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxUcmFuc2FjdGlvblN1cmZhY2U+KFxuICAgICAgYC9hcGkvdjEvdHJhbnNhY3Rpb25zLyR7aWRlbnRpZmllcihpZCl9YCxcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBjcmVhdGVUcmFuc2FjdGlvbihpbnB1dDogVHJhbnNhY3Rpb25DcmVhdGUsIGtleTogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPFRyYW5zYWN0aW9uUmVjb3JkPihcIi9hcGkvdjEvdHJhbnNhY3Rpb25zXCIsIHtcbiAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiLCBcIklkZW1wb3RlbmN5LUtleVwiOiBrZXkgfSxcbiAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KGlucHV0KSxcbiAgICB9KTtcbiAgfSxcblxuICByZXBsYWNlVHJhbnNhY3Rpb25UZXJtcyhcbiAgICBpZDogc3RyaW5nLFxuICAgIHJldmlzaW9uOiBudW1iZXIsXG4gICAgaW5wdXQ6IFRyYW5zYWN0aW9uVGVybXNJbnB1dCxcbiAgKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIHRyYW5zYWN0aW9uOiBUcmFuc2FjdGlvblJlY29yZDtcbiAgICAgIHRlcm1zOiBUcmFuc2FjdGlvblRlcm1zU25hcHNob3Q7XG4gICAgfT4oYC9hcGkvdjEvdHJhbnNhY3Rpb25zLyR7aWRlbnRpZmllcihpZCl9L3Rlcm1zYCwge1xuICAgICAgbWV0aG9kOiBcIlBVVFwiLFxuICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBleHBlY3RlZF9yZXZpc2lvbjogcmV2aXNpb24sIC4uLmlucHV0IH0pLFxuICAgIH0pO1xuICB9LFxuXG4gIHN0YXJ0VHJhbnNhY3Rpb25SZXZpZXcoaWQ6IHN0cmluZywgcmV2aXNpb246IG51bWJlcikge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxUcmFuc2FjdGlvblJlY29yZD4oXG4gICAgICBgL2FwaS92MS90cmFuc2FjdGlvbnMvJHtpZGVudGlmaWVyKGlkKX0vcmV2aWV3YCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IGV4cGVjdGVkX3JldmlzaW9uOiByZXZpc2lvbiB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICBjb25maXJtVHJhbnNhY3Rpb25SZXZpZXcoaWQ6IHN0cmluZywgcmV2aXNpb246IG51bWJlciwgdGVybXNTaGEyNTY6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICB0cmFuc2FjdGlvbjogVHJhbnNhY3Rpb25SZWNvcmQ7XG4gICAgICByZXZpZXdfYmluZGluZzoge1xuICAgICAgICB0cmFuc2FjdGlvbl9pZDogc3RyaW5nO1xuICAgICAgICB0cmFuc2FjdGlvbl9yZXZpc2lvbjogbnVtYmVyO1xuICAgICAgICB0ZXJtc19yZXZpc2lvbjogbnVtYmVyO1xuICAgICAgICB0ZXJtc19zaGEyNTY6IHN0cmluZztcbiAgICAgICAgY3VycmVuY3k6IHN0cmluZztcbiAgICAgICAgdG90YWxfbWlub3I6IG51bWJlcjtcbiAgICAgICAgcHJvdmlkZXJfcXVvdGVfaWQ6IHN0cmluZyB8IG51bGw7XG4gICAgICAgIHF1b3RlZF9hdDogc3RyaW5nO1xuICAgICAgICBxdW90ZV9leHBpcmVzX2F0OiBzdHJpbmc7XG4gICAgICB9O1xuICAgICAgZXhlY3V0aW9uOiB7IGF2YWlsYWJsZTogZmFsc2U7IGJvdW5kYXJ5OiBcImV4dGVybmFsX2FjdGlvbl9vbmx5XCIgfTtcbiAgICB9PihgL2FwaS92MS90cmFuc2FjdGlvbnMvJHtpZGVudGlmaWVyKGlkKX0vcmV2aWV3L2NvbmZpcm1gLCB7XG4gICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICBleHBlY3RlZF9yZXZpc2lvbjogcmV2aXNpb24sXG4gICAgICAgIHRlcm1zX3NoYTI1NjogZGlnZXN0SWRlbnRpZmllcih0ZXJtc1NoYTI1NiksXG4gICAgICB9KSxcbiAgICB9KTtcbiAgfSxcblxuICBjYW5jZWxUcmFuc2FjdGlvbihpZDogc3RyaW5nLCByZXZpc2lvbjogbnVtYmVyKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPFRyYW5zYWN0aW9uUmVjb3JkPihcbiAgICAgIGAvYXBpL3YxL3RyYW5zYWN0aW9ucy8ke2lkZW50aWZpZXIoaWQpfS9jYW5jZWxgLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgZXhwZWN0ZWRfcmV2aXNpb246IHJldmlzaW9uIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIHRyYW5zYWN0aW9uRXhlY3V0aW9uKGlkOiBzdHJpbmcsIHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPFRyYW5zYWN0aW9uRXhlY3V0aW9uU3VyZmFjZT4oXG4gICAgICBgL2FwaS92MS90cmFuc2FjdGlvbnMvJHtpZGVudGlmaWVyKGlkKX0vZXhlY3V0aW9uYCxcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBzeW5jVHJhbnNhY3Rpb25FeGVjdXRpb24oaWQ6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICB0cmFuc2FjdGlvbjogVHJhbnNhY3Rpb25SZWNvcmQ7XG4gICAgICBsaW5rOiBUcmFuc2FjdGlvbkV4ZWN1dGlvbkxpbms7XG4gICAgICBldmlkZW5jZTogVHJhbnNhY3Rpb25SZWNvbmNpbGlhdGlvbkV2aWRlbmNlO1xuICAgIH0+KGAvYXBpL3YxL3RyYW5zYWN0aW9ucy8ke2lkZW50aWZpZXIoaWQpfS9leGVjdXRpb24vc3luY2AsIHtcbiAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgfSk7XG4gIH0sXG5cbiAgcmVjb25jaWxlVHJhbnNhY3Rpb24oaWQ6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV1cbiAgICAgIC5yZXNwb25zZShcbiAgICAgICAgYC9hcGkvdjEvdHJhbnNhY3Rpb25zLyR7aWRlbnRpZmllcihpZCl9L3JlY29uY2lsZWAsXG4gICAgICAgIHsgbWV0aG9kOiBcIlBPU1RcIiB9LFxuICAgICAgICA2NTAwMCxcbiAgICAgIClcbiAgICAgIC50aGVuKFxuICAgICAgICAocmVzcG9uc2UpID0+XG4gICAgICAgICAgcmVzcG9uc2UuanNvbigpIGFzIFByb21pc2U8e1xuICAgICAgICAgICAgdHJhbnNhY3Rpb246IFRyYW5zYWN0aW9uUmVjb3JkO1xuICAgICAgICAgICAgbGluazogVHJhbnNhY3Rpb25FeGVjdXRpb25MaW5rO1xuICAgICAgICAgICAgZXZpZGVuY2U6IFRyYW5zYWN0aW9uUmVjb25jaWxpYXRpb25FdmlkZW5jZTtcbiAgICAgICAgICB9PixcbiAgICAgICk7XG4gIH0sXG59IHNhdGlzZmllcyBUaGlzVHlwZTxFbmRwb2ludENvbnRleHQ+O1xuIiwgImltcG9ydCB7IHRyYW5zcG9ydEtleSwgdHlwZSBFbmRwb2ludENvbnRleHQgfSBmcm9tIFwiLi4vdHJhbnNwb3J0XCI7XG5pbXBvcnQgeyBpZGVudGlmaWVyIH0gZnJvbSBcIi4uL3ZhbGlkYXRpb25cIjtcbmltcG9ydCB0eXBlIHsgRXh0ZXJuYWxBY3Rpb24gfSBmcm9tIFwiLi4vYWdlbnQtdHlwZXNcIjtcbmltcG9ydCB0eXBlIHtcbiAgTmVnb3RpYXRpb25MaW1pdCxcbiAgTmVnb3RpYXRpb25PZmZlclRlcm0sXG4gIE5lZ290aWF0aW9uT2ZmZXIsXG4gIE5lZ290aWF0aW9uUHJvcG9zYWwsXG4gIE5lZ290aWF0aW9uQ2FzZSxcbiAgTmVnb3RpYXRpb25DYXNlQ3JlYXRlLFxufSBmcm9tIFwiLi4vdHJhbnNhY3Rpb24tdHlwZXNcIjtcblxuZXhwb3J0IGNvbnN0IG5lZ290aWF0aW9uc0VuZHBvaW50cyA9IHtcbiAgbmVnb3RpYXRpb25zKHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIGVuYWJsZWQ6IGJvb2xlYW47XG4gICAgICBwcm9wb3NhbHNfZW5hYmxlZD86IGJvb2xlYW47XG4gICAgICBwcm9wb3NhbF9wcm9tb3Rpb25fZW5hYmxlZD86IGJvb2xlYW47XG4gICAgICBjYXNlczogTmVnb3RpYXRpb25DYXNlW107XG4gICAgfT4oXCIvYXBpL3YxL25lZ290aWF0aW9uc1wiLCB7IHNpZ25hbCB9KTtcbiAgfSxcblxuICBuZWdvdGlhdGlvbihpZDogc3RyaW5nLCBzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxOZWdvdGlhdGlvbkNhc2U+KFxuICAgICAgYC9hcGkvdjEvbmVnb3RpYXRpb25zLyR7aWRlbnRpZmllcihpZCl9YCxcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBjcmVhdGVOZWdvdGlhdGlvbihpbnB1dDogTmVnb3RpYXRpb25DYXNlQ3JlYXRlLCBrZXk6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxOZWdvdGlhdGlvbkNhc2U+KFwiL2FwaS92MS9uZWdvdGlhdGlvbnNcIiwge1xuICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsIFwiSWRlbXBvdGVuY3ktS2V5XCI6IGtleSB9LFxuICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoaW5wdXQpLFxuICAgIH0pO1xuICB9LFxuXG4gIHVwZGF0ZU5lZ290aWF0aW9uKFxuICAgIGlkOiBzdHJpbmcsXG4gICAgcmV2aXNpb246IG51bWJlcixcbiAgICBpbnB1dDoge1xuICAgICAgc3ViamVjdD86IHN0cmluZztcbiAgICAgIG9iamVjdGl2ZT86IHN0cmluZztcbiAgICAgIGxpbWl0cz86IE5lZ290aWF0aW9uTGltaXRbXTtcbiAgICB9LFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248TmVnb3RpYXRpb25DYXNlPihcbiAgICAgIGAvYXBpL3YxL25lZ290aWF0aW9ucy8ke2lkZW50aWZpZXIoaWQpfWAsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQQVRDSFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgZXhwZWN0ZWRfcmV2aXNpb246IHJldmlzaW9uLCAuLi5pbnB1dCB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICB0cmFuc2l0aW9uTmVnb3RpYXRpb24oXG4gICAgaWQ6IHN0cmluZyxcbiAgICByZXZpc2lvbjogbnVtYmVyLFxuICAgIHN0YXRlOiBcImFjdGl2ZVwiIHwgXCJwYXVzZWRcIiB8IFwiY2xvc2VkXCIgfCBcImNhbmNlbGxlZFwiLFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248TmVnb3RpYXRpb25DYXNlPihcbiAgICAgIGAvYXBpL3YxL25lZ290aWF0aW9ucy8ke2lkZW50aWZpZXIoaWQpfS90cmFuc2l0aW9uYCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IGV4cGVjdGVkX3JldmlzaW9uOiByZXZpc2lvbiwgc3RhdGUgfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgYXBwZW5kTmVnb3RpYXRpb25PZmZlcihcbiAgICBpZDogc3RyaW5nLFxuICAgIGlucHV0OiB7XG4gICAgICBkaXJlY3Rpb246IFwib3Vyc1wiIHwgXCJ0aGVpcnNcIjtcbiAgICAgIGtpbmQ6IFwicHJvcG9zYWxcIiB8IFwiY291bnRlcm9mZmVyXCIgfCBcImNvbW1pdG1lbnRcIiB8IFwicmVzcG9uc2VcIjtcbiAgICAgIHN1bW1hcnk6IHN0cmluZztcbiAgICAgIHRlcm1zOiBOZWdvdGlhdGlvbk9mZmVyVGVybVtdO1xuICAgICAgZXh0ZXJuYWxfYWN0aW9uX2lkPzogc3RyaW5nIHwgbnVsbDtcbiAgICAgIG9jY3VycmVkX2F0OiBzdHJpbmc7XG4gICAgfSxcbiAgICBrZXk6IHN0cmluZyxcbiAgKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPE5lZ290aWF0aW9uT2ZmZXI+KFxuICAgICAgYC9hcGkvdjEvbmVnb3RpYXRpb25zLyR7aWRlbnRpZmllcihpZCl9L29mZmVyc2AsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsIFwiSWRlbXBvdGVuY3ktS2V5XCI6IGtleSB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeShpbnB1dCksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgZ2VuZXJhdGVOZWdvdGlhdGlvblByb3Bvc2FsKFxuICAgIGlkOiBzdHJpbmcsXG4gICAgcmV2aXNpb246IG51bWJlcixcbiAgICBraW5kOiBcInByb3Bvc2FsXCIgfCBcImNvdW50ZXJvZmZlclwiIHwgXCJyZXNwb25zZVwiLFxuICAgIG91dHB1dExhbmd1YWdlOiBzdHJpbmcsXG4gICAga2V5OiBzdHJpbmcsXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxOZWdvdGlhdGlvblByb3Bvc2FsPihcbiAgICAgIGAvYXBpL3YxL25lZ290aWF0aW9ucy8ke2lkZW50aWZpZXIoaWQpfS9wcm9wb3NhbHNgLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiLCBcIklkZW1wb3RlbmN5LUtleVwiOiBrZXkgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgIGV4cGVjdGVkX3JldmlzaW9uOiByZXZpc2lvbixcbiAgICAgICAgICBraW5kLFxuICAgICAgICAgIG91dHB1dF9sYW5ndWFnZTogb3V0cHV0TGFuZ3VhZ2UsXG4gICAgICAgIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIGRpc21pc3NOZWdvdGlhdGlvblByb3Bvc2FsKGNhc2VJZDogc3RyaW5nLCBwcm9wb3NhbDogTmVnb3RpYXRpb25Qcm9wb3NhbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxOZWdvdGlhdGlvblByb3Bvc2FsPihcbiAgICAgIGAvYXBpL3YxL25lZ290aWF0aW9ucy8ke2lkZW50aWZpZXIoY2FzZUlkKX0vcHJvcG9zYWxzLyR7aWRlbnRpZmllcihwcm9wb3NhbC5pZCl9L2Rpc21pc3NgLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgcHJvcG9zYWxfaGFzaDogcHJvcG9zYWwucHJvcG9zYWxfaGFzaCB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICBwcm9tb3RlTmVnb3RpYXRpb25Qcm9wb3NhbChjYXNlSWQ6IHN0cmluZywgcHJvcG9zYWw6IE5lZ290aWF0aW9uUHJvcG9zYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248RXh0ZXJuYWxBY3Rpb24+KFxuICAgICAgYC9hcGkvdjEvbmVnb3RpYXRpb25zLyR7aWRlbnRpZmllcihjYXNlSWQpfS9wcm9wb3NhbHMvJHtpZGVudGlmaWVyKHByb3Bvc2FsLmlkKX0vcHJvbW90ZWAsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBwcm9wb3NhbF9oYXNoOiBwcm9wb3NhbC5wcm9wb3NhbF9oYXNoIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIHJlY29yZENvbmZpcm1lZE5lZ290aWF0aW9uU2VuZChcbiAgICBjYXNlSWQ6IHN0cmluZyxcbiAgICBwcm9wb3NhbDogTmVnb3RpYXRpb25Qcm9wb3NhbCxcbiAgKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPE5lZ290aWF0aW9uT2ZmZXI+KFxuICAgICAgYC9hcGkvdjEvbmVnb3RpYXRpb25zLyR7aWRlbnRpZmllcihjYXNlSWQpfS9wcm9wb3NhbHMvJHtpZGVudGlmaWVyKHByb3Bvc2FsLmlkKX0vcmVjb3JkLWNvbmZpcm1lZC1zZW5kYCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IHByb3Bvc2FsX2hhc2g6IHByb3Bvc2FsLnByb3Bvc2FsX2hhc2ggfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG59IHNhdGlzZmllcyBUaGlzVHlwZTxFbmRwb2ludENvbnRleHQ+O1xuIiwgImltcG9ydCB7IHRyYW5zcG9ydEtleSwgdHlwZSBFbmRwb2ludENvbnRleHQgfSBmcm9tIFwiLi4vdHJhbnNwb3J0XCI7XG5pbXBvcnQgeyBpZGVudGlmaWVyLCBkaWdlc3RJZGVudGlmaWVyIH0gZnJvbSBcIi4uL3ZhbGlkYXRpb25cIjtcbmltcG9ydCB0eXBlIHtcbiAgUGVyc29uYWxHb2FsLFxuICBQZXJzb25hbEdvYWxDcmVhdGUsXG4gIFBlcnNvbmFsU3VnZ2VzdGlvblByZWZlcmVuY2VzLFxuICBQZXJzb25hbFN1Z2dlc3Rpb24sXG4gIEFnZW50UnVuLFxufSBmcm9tIFwiLi4vYWdlbnQtdHlwZXNcIjtcblxuZXhwb3J0IGNvbnN0IGdvYWxzRW5kcG9pbnRzID0ge1xuICBnb2FscyhzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7IGVuYWJsZWQ6IGJvb2xlYW47IGdvYWxzOiBQZXJzb25hbEdvYWxbXSB9PihcbiAgICAgIFwiL2FwaS92MS9nb2Fsc1wiLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICApO1xuICB9LFxuXG4gIHBlcnNvbmFsU3VnZ2VzdGlvblByZWZlcmVuY2VzKHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPFBlcnNvbmFsU3VnZ2VzdGlvblByZWZlcmVuY2VzPihcbiAgICAgIFwiL2FwaS92MS9wZXJzb25hbC1zdWdnZXN0aW9uLXByZWZlcmVuY2VzXCIsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gIH0sXG5cbiAgc2F2ZVBlcnNvbmFsU3VnZ2VzdGlvblByZWZlcmVuY2VzKFxuICAgIGVuYWJsZWQ6IGJvb2xlYW4sXG4gICAgZGVsaXZlcnlFbmFibGVkID0gZmFsc2UsXG4gICAgZXZlbnREZWxpdmVyeUVuYWJsZWQgPSBmYWxzZSxcbiAgICBldmVudFRpbWV6b25lID0gXCJVVENcIixcbiAgKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPFBlcnNvbmFsU3VnZ2VzdGlvblByZWZlcmVuY2VzPihcbiAgICAgIFwiL2FwaS92MS9wZXJzb25hbC1zdWdnZXN0aW9uLXByZWZlcmVuY2VzXCIsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQVVRcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgICAgZW5hYmxlZCxcbiAgICAgICAgICBkZWxpdmVyeV9lbmFibGVkOiBkZWxpdmVyeUVuYWJsZWQsXG4gICAgICAgICAgZXZlbnRfZGVsaXZlcnlfZW5hYmxlZDogZXZlbnREZWxpdmVyeUVuYWJsZWQsXG4gICAgICAgICAgZXZlbnRfdGltZXpvbmU6IGV2ZW50VGltZXpvbmUsXG4gICAgICAgIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIHBlcnNvbmFsU3VnZ2VzdGlvbnMoc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgYXZhaWxhYmxlOiBib29sZWFuO1xuICAgICAgZW5hYmxlZDogYm9vbGVhbjtcbiAgICAgIHN1Z2dlc3Rpb25zOiBQZXJzb25hbFN1Z2dlc3Rpb25bXTtcbiAgICB9PihcIi9hcGkvdjEvcGVyc29uYWwtc3VnZ2VzdGlvbnNcIiwgeyBzaWduYWwgfSk7XG4gIH0sXG5cbiAgcmFua1BlcnNvbmFsU3VnZ2VzdGlvbnMoKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIGF2YWlsYWJsZTogYm9vbGVhbjtcbiAgICAgIGVuYWJsZWQ6IGJvb2xlYW47XG4gICAgICBtb2RlOiBcImRldGVybWluaXN0aWNcIiB8IFwibW9kZWxcIjtcbiAgICAgIG1vZGVsOiBzdHJpbmcgfCBudWxsO1xuICAgICAgcHJvbXB0X3NoYTI1Njogc3RyaW5nIHwgbnVsbDtcbiAgICAgIGxhdGVuY3lfbXM6IG51bWJlcjtcbiAgICAgIHN1Z2dlc3Rpb25zOiBQZXJzb25hbFN1Z2dlc3Rpb25bXTtcbiAgICB9PihcIi9hcGkvdjEvcGVyc29uYWwtc3VnZ2VzdGlvbnMvcmFua1wiLCB7IG1ldGhvZDogXCJQT1NUXCIgfSk7XG4gIH0sXG5cbiAgZGlzbWlzc1BlcnNvbmFsU3VnZ2VzdGlvbihpZDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHsgaWQ6IHN0cmluZzsgc3RhdGU6IFwiZGlzbWlzc2VkXCIgfT4oXG4gICAgICBgL2FwaS92MS9wZXJzb25hbC1zdWdnZXN0aW9ucy8ke2RpZ2VzdElkZW50aWZpZXIoaWQpfS9kaXNtaXNzYCxcbiAgICAgIHsgbWV0aG9kOiBcIlBPU1RcIiB9LFxuICAgICk7XG4gIH0sXG5cbiAgZ29hbChpZDogc3RyaW5nLCBzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxQZXJzb25hbEdvYWw+KFxuICAgICAgYC9hcGkvdjEvZ29hbHMvJHtpZGVudGlmaWVyKGlkKX1gLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICApO1xuICB9LFxuXG4gIGNyZWF0ZUdvYWwoaW5wdXQ6IFBlcnNvbmFsR29hbENyZWF0ZSwga2V5OiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248UGVyc29uYWxHb2FsPihcIi9hcGkvdjEvZ29hbHNcIiwge1xuICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsIFwiSWRlbXBvdGVuY3ktS2V5XCI6IGtleSB9LFxuICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoaW5wdXQpLFxuICAgIH0pO1xuICB9LFxuXG4gIHVwZGF0ZUdvYWwoXG4gICAgaWQ6IHN0cmluZyxcbiAgICByZXZpc2lvbjogbnVtYmVyLFxuICAgIGlucHV0OiBQYXJ0aWFsPFxuICAgICAgUGljazxcbiAgICAgICAgUGVyc29uYWxHb2FsQ3JlYXRlLFxuICAgICAgICB8IFwib2JqZWN0aXZlXCJcbiAgICAgICAgfCBcInN1Y2Nlc3NfY3JpdGVyaWFcIlxuICAgICAgICB8IFwiY29uc3RyYWludHNcIlxuICAgICAgICB8IFwiZGVhZGxpbmVfYXRcIlxuICAgICAgICB8IFwidGltZXpvbmVcIlxuICAgICAgICB8IFwibWlsZXN0b25lc1wiXG4gICAgICAgIHwgXCJidWRnZXRcIlxuICAgICAgICB8IFwibmV4dF9yZXZpZXdfYXRcIlxuICAgICAgPlxuICAgID4sXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxQZXJzb25hbEdvYWw+KFxuICAgICAgYC9hcGkvdjEvZ29hbHMvJHtpZGVudGlmaWVyKGlkKX1gLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUEFUQ0hcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IGV4cGVjdGVkX3JldmlzaW9uOiByZXZpc2lvbiwgLi4uaW5wdXQgfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgdHJhbnNpdGlvbkdvYWwoXG4gICAgaWQ6IHN0cmluZyxcbiAgICByZXZpc2lvbjogbnVtYmVyLFxuICAgIGFjdGlvbjogXCJwYXVzZVwiIHwgXCJyZXN1bWVcIiB8IFwiY2FuY2VsXCIsXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxQZXJzb25hbEdvYWw+KFxuICAgICAgYC9hcGkvdjEvZ29hbHMvJHtpZGVudGlmaWVyKGlkKX0vJHthY3Rpb259YCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IGV4cGVjdGVkX3JldmlzaW9uOiByZXZpc2lvbiB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICBydW5Hb2FsKGlkOiBzdHJpbmcsIHJldmlzaW9uOiBudW1iZXIsIG91dHB1dExhbmd1YWdlOiBzdHJpbmcsIGtleTogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEFnZW50UnVuPihcbiAgICAgIGAvYXBpL3YxL2dvYWxzLyR7aWRlbnRpZmllcihpZCl9L3J1bmAsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsIFwiSWRlbXBvdGVuY3ktS2V5XCI6IGtleSB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgICAgZXhwZWN0ZWRfcmV2aXNpb246IHJldmlzaW9uLFxuICAgICAgICAgIG91dHB1dF9sYW5ndWFnZTogb3V0cHV0TGFuZ3VhZ2UsXG4gICAgICAgIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxufSBzYXRpc2ZpZXMgVGhpc1R5cGU8RW5kcG9pbnRDb250ZXh0PjtcbiIsICJpbXBvcnQgeyB0cmFuc3BvcnRLZXksIHR5cGUgRW5kcG9pbnRDb250ZXh0IH0gZnJvbSBcIi4uL3RyYW5zcG9ydFwiO1xuaW1wb3J0IHsgaWRlbnRpZmllciB9IGZyb20gXCIuLi92YWxpZGF0aW9uXCI7XG5pbXBvcnQgdHlwZSB7XG4gIEF1dG9tYXRpb25TY2hlZHVsZSxcbiAgUGVyc29uYWxBdXRvbWF0aW9uLFxuICBBdXRvbWF0aW9uSGlzdG9yeUl0ZW0sXG59IGZyb20gXCIuLi9hZ2VudC10eXBlc1wiO1xuXG5leHBvcnQgY29uc3QgYXV0b21hdGlvbnNFbmRwb2ludHMgPSB7XG4gIGF1dG9tYXRpb25zKHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIGVuYWJsZWQ6IGJvb2xlYW47XG4gICAgICBhdXRvbWF0aW9uczogUGVyc29uYWxBdXRvbWF0aW9uW107XG4gICAgfT4oXCIvYXBpL3YxL2F1dG9tYXRpb25zXCIsIHsgc2lnbmFsIH0pO1xuICB9LFxuXG4gIGNyZWF0ZUF1dG9tYXRpb24oXG4gICAgaW5wdXQ6IHtcbiAgICAgIGdvYWxfaWQ6IHN0cmluZztcbiAgICAgIGdvYWxfcmV2aXNpb246IG51bWJlcjtcbiAgICAgIHRpbWV6b25lOiBzdHJpbmc7XG4gICAgICBzY2hlZHVsZTogQXV0b21hdGlvblNjaGVkdWxlO1xuICAgICAgcnVuX3Byb2ZpbGU6XG4gICAgICAgIHwgXCJnb2FsXCJcbiAgICAgICAgfCBcInJlbWluZGVyXCJcbiAgICAgICAgfCBcImJyaWVmaW5nXCJcbiAgICAgICAgfCBcIm1lZXRpbmdcIlxuICAgICAgICB8IFwiZW1haWxcIlxuICAgICAgICB8IFwiZGVhZGxpbmVcIlxuICAgICAgICB8IFwicHJvYWN0aXZlXCI7XG4gICAgICBjb25uZWN0b3JfcmVhZF9ncmFudF9pZHM6IHN0cmluZ1tdO1xuICAgICAgdG9vbF9hbGxvd2xpc3Q6IFBlcnNvbmFsQXV0b21hdGlvbltcInRvb2xfYWxsb3dsaXN0XCJdO1xuICAgICAgb3V0cHV0X2xhbmd1YWdlOiBzdHJpbmc7XG4gICAgICBvdmVybGFwX3BvbGljeTogXCJza2lwXCIgfCBcImJ1ZmZlcl9vbmVcIjtcbiAgICAgIGNhdGNodXBfd2luZG93X3NlY29uZHM6IG51bWJlcjtcbiAgICAgIHF1aWV0X2hvdXJzOiB7IHN0YXJ0OiBzdHJpbmc7IGVuZDogc3RyaW5nIH0gfCBudWxsO1xuICAgICAgZXhwaXJlc19hdDogc3RyaW5nIHwgbnVsbDtcbiAgICB9LFxuICAgIGtleTogc3RyaW5nLFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248UGVyc29uYWxBdXRvbWF0aW9uPihcIi9hcGkvdjEvYXV0b21hdGlvbnNcIiwge1xuICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsIFwiSWRlbXBvdGVuY3ktS2V5XCI6IGtleSB9LFxuICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoaW5wdXQpLFxuICAgIH0pO1xuICB9LFxuXG4gIHVwZGF0ZUF1dG9tYXRpb24oXG4gICAgaWQ6IHN0cmluZyxcbiAgICByZXZpc2lvbjogbnVtYmVyLFxuICAgIGlucHV0OiB7XG4gICAgICBzY2hlZHVsZT86IEF1dG9tYXRpb25TY2hlZHVsZTtcbiAgICAgIHF1aWV0X2hvdXJzPzogeyBzdGFydDogc3RyaW5nOyBlbmQ6IHN0cmluZyB9IHwgbnVsbDtcbiAgICAgIHRpbWV6b25lPzogc3RyaW5nO1xuICAgICAgdG9vbF9hbGxvd2xpc3Q/OiBQZXJzb25hbEF1dG9tYXRpb25bXCJ0b29sX2FsbG93bGlzdFwiXTtcbiAgICAgIGNvbm5lY3Rvcl9yZWFkX2dyYW50X2lkcz86IHN0cmluZ1tdO1xuICAgIH0sXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxQZXJzb25hbEF1dG9tYXRpb24+KFxuICAgICAgYC9hcGkvdjEvYXV0b21hdGlvbnMvJHtpZGVudGlmaWVyKGlkKX1gLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUEFUQ0hcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IGV4cGVjdGVkX3JldmlzaW9uOiByZXZpc2lvbiwgLi4uaW5wdXQgfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgYXV0b21hdGlvbkhpc3RvcnkoaWQ6IHN0cmluZywgc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248eyBoaXN0b3J5OiBBdXRvbWF0aW9uSGlzdG9yeUl0ZW1bXSB9PihcbiAgICAgIGAvYXBpL3YxL2F1dG9tYXRpb25zLyR7aWRlbnRpZmllcihpZCl9L2hpc3RvcnlgLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICApO1xuICB9LFxuXG4gIHRyYW5zaXRpb25BdXRvbWF0aW9uKFxuICAgIGlkOiBzdHJpbmcsXG4gICAgcmV2aXNpb246IG51bWJlcixcbiAgICBhY3Rpb246IFwicGF1c2VcIiB8IFwicmVzdW1lXCIgfCBcImNhbmNlbFwiLFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248UGVyc29uYWxBdXRvbWF0aW9uPihcbiAgICAgIGAvYXBpL3YxL2F1dG9tYXRpb25zLyR7aWRlbnRpZmllcihpZCl9LyR7YWN0aW9ufWAsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBleHBlY3RlZF9yZXZpc2lvbjogcmV2aXNpb24gfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG59IHNhdGlzZmllcyBUaGlzVHlwZTxFbmRwb2ludENvbnRleHQ+O1xuIiwgImltcG9ydCB7IHRyYW5zcG9ydEtleSwgdHlwZSBFbmRwb2ludENvbnRleHQgfSBmcm9tIFwiLi4vdHJhbnNwb3J0XCI7XG5pbXBvcnQgeyBpZGVudGlmaWVyLCBkaWdlc3RJZGVudGlmaWVyIH0gZnJvbSBcIi4uL3ZhbGlkYXRpb25cIjtcbmltcG9ydCB0eXBlIHtcbiAgQWdlbnROb3RpZmljYXRpb24sXG4gIE5vdGlmaWNhdGlvblByZWZlcmVuY2VzLFxuICBCcm93c2VyUHVzaENvbmZpZyxcbiAgQnJvd3NlclB1c2hTdWJzY3JpcHRpb25JbnB1dCxcbiAgTm90aWZpY2F0aW9uRGlnZXN0LFxufSBmcm9tIFwiLi4vYWdlbnQtdHlwZXNcIjtcblxuZXhwb3J0IGNvbnN0IG5vdGlmaWNhdGlvbnNFbmRwb2ludHMgPSB7XG4gIG5vdGlmaWNhdGlvblByZWZlcmVuY2VzKHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPE5vdGlmaWNhdGlvblByZWZlcmVuY2VzPihcbiAgICAgIFwiL2FwaS92MS9ub3RpZmljYXRpb24tcHJlZmVyZW5jZXNcIixcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBzYXZlTm90aWZpY2F0aW9uUHJlZmVyZW5jZXModmFsdWU6IE5vdGlmaWNhdGlvblByZWZlcmVuY2VzKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPE5vdGlmaWNhdGlvblByZWZlcmVuY2VzPihcbiAgICAgIFwiL2FwaS92MS9ub3RpZmljYXRpb24tcHJlZmVyZW5jZXNcIixcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBVVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHZhbHVlKSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICBicm93c2VyUHVzaENvbmZpZyhzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxCcm93c2VyUHVzaENvbmZpZz4oXG4gICAgICBcIi9hcGkvdjEvYnJvd3Nlci1wdXNoL2NvbmZpZ1wiLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICApO1xuICB9LFxuXG4gIHNhdmVCcm93c2VyUHVzaFN1YnNjcmlwdGlvbih2YWx1ZTogQnJvd3NlclB1c2hTdWJzY3JpcHRpb25JbnB1dCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICBpZDogc3RyaW5nO1xuICAgICAgYWN0aXZlOiBib29sZWFuO1xuICAgICAgZXhwaXJlc19hdDogc3RyaW5nIHwgbnVsbDtcbiAgICB9PihcIi9hcGkvdjEvYnJvd3Nlci1wdXNoL3N1YnNjcmlwdGlvbnNcIiwge1xuICAgICAgbWV0aG9kOiBcIlBVVFwiLFxuICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkodmFsdWUpLFxuICAgIH0pO1xuICB9LFxuXG4gIGJyb3dzZXJQdXNoU3Vic2NyaXB0aW9uU3RhdHVzKGVuZHBvaW50OiBzdHJpbmcsIHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHsgYWN0aXZlOiBib29sZWFuIH0+KFxuICAgICAgXCIvYXBpL3YxL2Jyb3dzZXItcHVzaC9zdWJzY3JpcHRpb25zL3N0YXR1c1wiLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgZW5kcG9pbnQgfSksXG4gICAgICAgIHNpZ25hbCxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICBkZWFjdGl2YXRlQnJvd3NlclB1c2hTdWJzY3JpcHRpb24oZW5kcG9pbnQ6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7IGlkOiBzdHJpbmc7IGFjdGl2ZTogZmFsc2UgfT4oXG4gICAgICBcIi9hcGkvdjEvYnJvd3Nlci1wdXNoL3N1YnNjcmlwdGlvbnMvZGVhY3RpdmF0ZVwiLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgZW5kcG9pbnQgfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgbm90aWZpY2F0aW9ucyhzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICBlbmFibGVkOiBib29sZWFuO1xuICAgICAgbm90aWZpY2F0aW9uczogQWdlbnROb3RpZmljYXRpb25bXTtcbiAgICB9PihcIi9hcGkvdjEvbm90aWZpY2F0aW9uc1wiLCB7IHNpZ25hbCB9KTtcbiAgfSxcblxuICBub3RpZmljYXRpb25EaWdlc3RzKHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIGVuYWJsZWQ6IGJvb2xlYW47XG4gICAgICBkaWdlc3RzOiBOb3RpZmljYXRpb25EaWdlc3RbXTtcbiAgICB9PihcIi9hcGkvdjEvbm90aWZpY2F0aW9uLWRpZ2VzdHNcIiwgeyBzaWduYWwgfSk7XG4gIH0sXG5cbiAgcmVhZE5vdGlmaWNhdGlvbkRpZ2VzdChpZDogc3RyaW5nLCBub3RpZmljYXRpb25JZHM6IHN0cmluZ1tdKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIGlkOiBzdHJpbmc7XG4gICAgICBub3RpZmljYXRpb25zOiB7IGlkOiBzdHJpbmc7IHN0YXRlOiBcInJlYWRcIjsgcmVhZF9hdDogc3RyaW5nIHwgbnVsbCB9W107XG4gICAgfT4oYC9hcGkvdjEvbm90aWZpY2F0aW9uLWRpZ2VzdHMvJHtkaWdlc3RJZGVudGlmaWVyKGlkKX0vcmVhZGAsIHtcbiAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IG5vdGlmaWNhdGlvbl9pZHM6IG5vdGlmaWNhdGlvbklkcyB9KSxcbiAgICB9KTtcbiAgfSxcblxuICByZWFkTm90aWZpY2F0aW9uKGlkOiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgaWQ6IHN0cmluZztcbiAgICAgIHN0YXRlOiBcInJlYWRcIjtcbiAgICAgIHJlYWRfYXQ6IHN0cmluZztcbiAgICB9PihgL2FwaS92MS9ub3RpZmljYXRpb25zLyR7aWRlbnRpZmllcihpZCl9L3JlYWRgLCB7IG1ldGhvZDogXCJQT1NUXCIgfSk7XG4gIH0sXG59IHNhdGlzZmllcyBUaGlzVHlwZTxFbmRwb2ludENvbnRleHQ+O1xuIiwgImltcG9ydCB7IHRyYW5zcG9ydEtleSwgdHlwZSBFbmRwb2ludENvbnRleHQgfSBmcm9tIFwiLi4vdHJhbnNwb3J0XCI7XG5pbXBvcnQgeyBpZGVudGlmaWVyIH0gZnJvbSBcIi4uL3ZhbGlkYXRpb25cIjtcbmltcG9ydCB0eXBlIHsgTWVtb3J5RmFjdCwgTWVtb3J5UHJvcG9zYWwgfSBmcm9tIFwiLi4vYWdlbnQtdHlwZXNcIjtcblxuZXhwb3J0IGNvbnN0IG1lbW9yeUVuZHBvaW50cyA9IHtcbiAgbWVtb3J5KHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIGVuYWJsZWQ6IGJvb2xlYW47XG4gICAgICBmYWN0czogTWVtb3J5RmFjdFtdO1xuICAgICAgbWF4X3NlbGVjdGVkX2ZhY3RzPzogbnVtYmVyO1xuICAgIH0+KFwiL2FwaS92MS9tZW1vcnlcIiwgeyBzaWduYWwgfSk7XG4gIH0sXG5cbiAgdXBkYXRlTWVtb3J5RmFjdChcbiAgICBpZDogc3RyaW5nLFxuICAgIHZhbHVlOiBzdHJpbmcsXG4gICAgbGFuZ3VhZ2U6IHN0cmluZyxcbiAgICBleHBlY3RlZFZlcnNpb246IG51bWJlcixcbiAgICBleHBpcmVzQXQ6IHN0cmluZyB8IG51bGwsXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxNZW1vcnlGYWN0PihcbiAgICAgIGAvYXBpL3YxL21lbW9yeS8ke2lkZW50aWZpZXIoaWQpfWAsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQVVRcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgICAgdmFsdWUsXG4gICAgICAgICAgbGFuZ3VhZ2UsXG4gICAgICAgICAgZXhwZWN0ZWRfdmVyc2lvbjogZXhwZWN0ZWRWZXJzaW9uLFxuICAgICAgICAgIGV4cGlyZXNfYXQ6IGV4cGlyZXNBdCxcbiAgICAgICAgfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgZGVsZXRlTWVtb3J5RmFjdChpZDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHsgaWQ6IHN0cmluZzsgZGVsZXRlZDogYm9vbGVhbiB9PihcbiAgICAgIGAvYXBpL3YxL21lbW9yeS8ke2lkZW50aWZpZXIoaWQpfWAsXG4gICAgICB7IG1ldGhvZDogXCJERUxFVEVcIiB9LFxuICAgICk7XG4gIH0sXG5cbiAgbWVtb3J5UHJvcG9zYWxzKHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIGVuYWJsZWQ6IGJvb2xlYW47XG4gICAgICBwcm9wb3NhbHM6IE1lbW9yeVByb3Bvc2FsW107XG4gICAgfT4oXCIvYXBpL3YxL21lbW9yeS1wcm9wb3NhbHNcIiwgeyBzaWduYWwgfSk7XG4gIH0sXG5cbiAgYWNjZXB0TWVtb3J5UHJvcG9zYWwoaWQ6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICBwcm9wb3NhbDogTWVtb3J5UHJvcG9zYWw7XG4gICAgICBmYWN0OiBNZW1vcnlGYWN0IHwgbnVsbDtcbiAgICB9PihgL2FwaS92MS9tZW1vcnktcHJvcG9zYWxzLyR7aWRlbnRpZmllcihpZCl9L2FjY2VwdGAsIHsgbWV0aG9kOiBcIlBPU1RcIiB9KTtcbiAgfSxcblxuICByZWplY3RNZW1vcnlQcm9wb3NhbChpZDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPE1lbW9yeVByb3Bvc2FsPihcbiAgICAgIGAvYXBpL3YxL21lbW9yeS1wcm9wb3NhbHMvJHtpZGVudGlmaWVyKGlkKX0vcmVqZWN0YCxcbiAgICAgIHsgbWV0aG9kOiBcIlBPU1RcIiB9LFxuICAgICk7XG4gIH0sXG59IHNhdGlzZmllcyBUaGlzVHlwZTxFbmRwb2ludENvbnRleHQ+O1xuIiwgImltcG9ydCB7IHRyYW5zcG9ydEtleSwgdHlwZSBFbmRwb2ludENvbnRleHQgfSBmcm9tIFwiLi4vdHJhbnNwb3J0XCI7XG5pbXBvcnQgeyBjb2RlUmV2aWV3UmVxdWVzdEtleSwgaWRlbnRpZmllciB9IGZyb20gXCIuLi92YWxpZGF0aW9uXCI7XG5pbXBvcnQgdHlwZSB7XG4gIEFnZW50VG9vbCxcbiAgQWdlbnRBY3Rpb25Qcm9wb3NhbCxcbiAgQWdlbnRDb250ZXh0LFxuICBDb2RlUmV2aWV3RGVjaXNpb24sXG4gIENvZGVQcm9wb3NhbFN1bW1hcnksXG4gIENvZGVQcm9wb3NhbERldGFpbCxcbiAgQWdlbnRSdW4sXG4gIEFnZW50UnVuSW5wdXQsXG4gIEV4dGVybmFsQWN0aW9uLFxufSBmcm9tIFwiLi4vYWdlbnQtdHlwZXNcIjtcblxuZXhwb3J0IGNvbnN0IGFnZW50c0VuZHBvaW50cyA9IHtcbiAgcmV2aWV3YWJsZUNvZGVQcm9wb3NhbHMocnVuSWQ6IHN0cmluZywgc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgcHJvcG9zYWxzOiBDb2RlUHJvcG9zYWxTdW1tYXJ5W107XG4gICAgICBleGVjdXRpb25fYXV0aG9yaXplZDogZmFsc2U7XG4gICAgICBnZW5lcmF0aW9uX2VuYWJsZWQ6IGJvb2xlYW47XG4gICAgfT4oYC9hcGkvdjEvYWdlbnQtcnVucy8ke2lkZW50aWZpZXIocnVuSWQpfS9jb2RlLXByb3Bvc2Fsc2AsIHsgc2lnbmFsIH0pO1xuICB9LFxuXG4gIGFzeW5jIGdlbmVyYXRlTW9kZWxDb2RlUHJvcG9zYWwocnVuSWQ6IHN0cmluZywga2V5OiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248Q29kZVByb3Bvc2FsRGV0YWlsPihcbiAgICAgIGAvYXBpL3YxL2FnZW50LXJ1bnMvJHtpZGVudGlmaWVyKHJ1bklkKX0vY29kZS1wcm9wb3NhbHMvZ2VuZXJhdGVgLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiSWRlbXBvdGVuY3ktS2V5XCI6IGNvZGVSZXZpZXdSZXF1ZXN0S2V5KGtleSkgfSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICBjb2RlUHJvcG9zYWwocnVuSWQ6IHN0cmluZywgcHJvcG9zYWxJZDogc3RyaW5nLCBzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxDb2RlUHJvcG9zYWxEZXRhaWw+KFxuICAgICAgYC9hcGkvdjEvYWdlbnQtcnVucy8ke2lkZW50aWZpZXIocnVuSWQpfS9jb2RlLXByb3Bvc2Fscy8ke2lkZW50aWZpZXIocHJvcG9zYWxJZCl9YCxcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICByZXZpZXdDb2RlUHJvcG9zYWwoXG4gICAgcnVuSWQ6IHN0cmluZyxcbiAgICBwcm9wb3NhbElkOiBzdHJpbmcsXG4gICAgaGFzaDogc3RyaW5nLFxuICAgIGRlY2lzaW9uOiBcImFwcHJvdmVcIiB8IFwicmVqZWN0XCIsXG4gICAgZXhwaXJlc0F0OiBzdHJpbmcsXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxDb2RlUmV2aWV3RGVjaXNpb24+KFxuICAgICAgYC9hcGkvdjEvYWdlbnQtcnVucy8ke2lkZW50aWZpZXIocnVuSWQpfS9jb2RlLXByb3Bvc2Fscy8ke2lkZW50aWZpZXIocHJvcG9zYWxJZCl9L3Jldmlld2AsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgIHJldmlld19zaGEyNTY6IGhhc2gsXG4gICAgICAgICAgZGVjaXNpb24sXG4gICAgICAgICAgZXhwaXJlc19hdDogZXhwaXJlc0F0LFxuICAgICAgICB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICByZXZva2VDb2RlUHJvcG9zYWwocnVuSWQ6IHN0cmluZywgcHJvcG9zYWxJZDogc3RyaW5nLCBoYXNoOiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgaWQ6IHN0cmluZztcbiAgICAgIHN0YXRlOiBcInJldm9rZWRcIjtcbiAgICAgIHNvdXJjZV9lcmFzZWQ6IHRydWU7XG4gICAgICBhcHByb3ZhbF9ncmFudGVkOiBmYWxzZTtcbiAgICAgIGNvZGVfZXhlY3V0ZWQ6IGZhbHNlO1xuICAgIH0+KFxuICAgICAgYC9hcGkvdjEvYWdlbnQtcnVucy8ke2lkZW50aWZpZXIocnVuSWQpfS9jb2RlLXByb3Bvc2Fscy8ke2lkZW50aWZpZXIocHJvcG9zYWxJZCl9L3Jldm9rZWAsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyByZXZpZXdfc2hhMjU2OiBoYXNoIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIGFnZW50Q29udGV4dChpZDogc3RyaW5nLCBzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxBZ2VudENvbnRleHQ+KFxuICAgICAgYC9hcGkvdjEvYWdlbnQtcnVucy8ke2lkZW50aWZpZXIoaWQpfS9jb250ZXh0YCxcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBhZ2VudFRvb2xzKHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHsgZW5hYmxlZDogYm9vbGVhbjsgdG9vbHM6IEFnZW50VG9vbFtdIH0+KFxuICAgICAgXCIvYXBpL3YxL2FnZW50LXRvb2xzXCIsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gIH0sXG5cbiAgYWdlbnRSdW5zKHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHsgcnVuczogQWdlbnRSdW5bXSB9PihcIi9hcGkvdjEvYWdlbnQtcnVuc1wiLCB7XG4gICAgICBzaWduYWwsXG4gICAgfSk7XG4gIH0sXG5cbiAgYWdlbnRSdW4oaWQ6IHN0cmluZywgc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248QWdlbnRSdW4+KFxuICAgICAgYC9hcGkvdjEvYWdlbnQtcnVucy8ke2lkZW50aWZpZXIoaWQpfWAsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gIH0sXG5cbiAgY3JlYXRlQWdlbnRSdW4oaW5wdXQ6IEFnZW50UnVuSW5wdXQsIGtleTogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEFnZW50UnVuPihcIi9hcGkvdjEvYWdlbnQtcnVuc1wiLCB7XG4gICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiwgXCJJZGVtcG90ZW5jeS1LZXlcIjoga2V5IH0sXG4gICAgICBib2R5OiBKU09OLnN0cmluZ2lmeShpbnB1dCksXG4gICAgfSk7XG4gIH0sXG5cbiAgY2FuY2VsQWdlbnRSdW4oaWQ6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxBZ2VudFJ1bj4oXG4gICAgICBgL2FwaS92MS9hZ2VudC1ydW5zLyR7aWRlbnRpZmllcihpZCl9L2NhbmNlbGAsXG4gICAgICB7IG1ldGhvZDogXCJQT1NUXCIgfSxcbiAgICApO1xuICB9LFxuXG4gIHByb21vdGVBY3Rpb25Qcm9wb3NhbChcbiAgICBydW5JZDogc3RyaW5nLFxuICAgIHByb3Bvc2FsSWQ6IHN0cmluZyxcbiAgICBwcm9wb3NhbEhhc2g6IHN0cmluZyxcbiAgICBjb25uZWN0aW9uSWQ6IHN0cmluZyxcbiAgKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEV4dGVybmFsQWN0aW9uPihcbiAgICAgIGAvYXBpL3YxL2FnZW50LXJ1bnMvJHtpZGVudGlmaWVyKHJ1bklkKX0vYWN0aW9uLXByb3Bvc2Fscy8ke2lkZW50aWZpZXIocHJvcG9zYWxJZCl9L3Byb21vdGVgLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHtcbiAgICAgICAgICBjb25uZWN0aW9uX2lkOiBpZGVudGlmaWVyKGNvbm5lY3Rpb25JZCksXG4gICAgICAgICAgcHJvcG9zYWxfaGFzaDogcHJvcG9zYWxIYXNoLFxuICAgICAgICB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICBkaXNtaXNzQWN0aW9uUHJvcG9zYWwoXG4gICAgcnVuSWQ6IHN0cmluZyxcbiAgICBwcm9wb3NhbElkOiBzdHJpbmcsXG4gICAgcHJvcG9zYWxIYXNoOiBzdHJpbmcsXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxBZ2VudEFjdGlvblByb3Bvc2FsPihcbiAgICAgIGAvYXBpL3YxL2FnZW50LXJ1bnMvJHtpZGVudGlmaWVyKHJ1bklkKX0vYWN0aW9uLXByb3Bvc2Fscy8ke2lkZW50aWZpZXIocHJvcG9zYWxJZCl9L2Rpc21pc3NgLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgcHJvcG9zYWxfaGFzaDogcHJvcG9zYWxIYXNoIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxufSBzYXRpc2ZpZXMgVGhpc1R5cGU8RW5kcG9pbnRDb250ZXh0PjtcbiIsICJpbXBvcnQge1xuICB0cmFuc3BvcnRLZXksXG4gIFdvcmtzcGFjZUVycm9yLFxuICB0eXBlIEVuZHBvaW50Q29udGV4dCxcbn0gZnJvbSBcIi4uL3RyYW5zcG9ydFwiO1xuaW1wb3J0IHsgaWRlbnRpZmllciB9IGZyb20gXCIuLi92YWxpZGF0aW9uXCI7XG5pbXBvcnQgdHlwZSB7IEFydGlmYWN0LCBBcnRpZmFjdERldGFpbCwgU291cmNlRG9jdW1lbnQgfSBmcm9tIFwiLi4vd29yay10eXBlc1wiO1xuXG5jb25zdCBURVhUX0FSVElGQUNUX1RZUEVTID0gbmV3IFNldChbXCJ0ZXh0L3BsYWluXCIsIFwidGV4dC9tYXJrZG93blwiXSk7XG5jb25zdCBNQVhfVEVYVF9BUlRJRkFDVF9CWVRFUyA9IDEwMjQgKiAxMDI0O1xuY29uc3QgTUFYX1NPVVJDRV9ET0NVTUVOVF9CWVRFUyA9IDggKiAxMDI0ICogMTAyNDtcblxuLyoqIE9ubHkgcGxhaW4tdGV4dCBhbmQgTWFya2Rvd24gZmlsZXMgYXJlIG9wZW5lZCBpbiB0aGUgZWRpdG9yLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGlzVGV4dEFydGlmYWN0KFxuICBhcnRpZmFjdDogUGljazxBcnRpZmFjdCwgXCJmaWxlbmFtZVwiIHwgXCJjb250ZW50X3R5cGVcIj4sXG4pOiBib29sZWFuIHtcbiAgY29uc3QgbWltZSA9IGFydGlmYWN0LmNvbnRlbnRfdHlwZS5zcGxpdChcIjtcIilbMF0/LnRyaW0oKS50b0xvd2VyQ2FzZSgpO1xuICBjb25zdCBleHRlbnNpb24gPSBhcnRpZmFjdC5maWxlbmFtZS50b0xvd2VyQ2FzZSgpLnNwbGl0KFwiLlwiKS5wb3AoKSA/PyBcIlwiO1xuICByZXR1cm4gKFxuICAgIFRFWFRfQVJUSUZBQ1RfVFlQRVMuaGFzKG1pbWUgPz8gXCJcIikgJiZcbiAgICBbXCJ0eHRcIiwgXCJtZFwiLCBcIm1hcmtkb3duXCJdLmluY2x1ZGVzKGV4dGVuc2lvbilcbiAgKTtcbn1cblxuZXhwb3J0IGNvbnN0IGRvY3VtZW50c0VuZHBvaW50cyA9IHtcbiAgZG9jdW1lbnRzKHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHsgZG9jdW1lbnRzOiBTb3VyY2VEb2N1bWVudFtdIH0+KFxuICAgICAgXCIvYXBpL3YxL2RvY3VtZW50c1wiLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICApO1xuICB9LFxuXG4gIGRlbGV0ZURvY3VtZW50KGlkOiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248eyBtZXNzYWdlOiBzdHJpbmcgfT4oXG4gICAgICBgL2FwaS92MS9kb2N1bWVudHMvJHtpZGVudGlmaWVyKGlkKX1gLFxuICAgICAgeyBtZXRob2Q6IFwiREVMRVRFXCIgfSxcbiAgICApO1xuICB9LFxuXG4gIGRvY3VtZW50KGlkOiBzdHJpbmcsIHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPFNvdXJjZURvY3VtZW50PihcbiAgICAgIGAvYXBpL3YxL2RvY3VtZW50cy8ke2lkZW50aWZpZXIoaWQpfWAsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gIH0sXG5cbiAgYXJ0aWZhY3QoaWQ6IHN0cmluZywgc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248QXJ0aWZhY3REZXRhaWw+KFxuICAgICAgYC9hcGkvdjEvYXJ0aWZhY3RzLyR7aWRlbnRpZmllcihpZCl9YCxcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBhc3luYyB1cGxvYWQoZmlsZTogRmlsZSwgaWRlbXBvdGVuY3lLZXk/OiBzdHJpbmcpOiBQcm9taXNlPFNvdXJjZURvY3VtZW50PiB7XG4gICAgaWYgKFxuICAgICAgIS9cXC4odHh0fGRvY3h8cGRmfGNzdnx4bHN4fHBwdHgpJC9pLnRlc3QoZmlsZS5uYW1lKSB8fFxuICAgICAgZmlsZS5zaXplIDwgMCB8fFxuICAgICAgKGZpbGUuc2l6ZSA9PT0gMCAmJiAhL1xcLnR4dCQvaS50ZXN0KGZpbGUubmFtZSkpIHx8XG4gICAgICBmaWxlLnNpemUgPiA4ICogMTAyNCAqIDEwMjRcbiAgICApIHtcbiAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcbiAgICAgICAgXCJDaG9vc2UgYSBUWFQsIERPQ1gsIFBERiwgQ1NWLCBYTFNYLCBvciBQUFRYIGZpbGUgdXAgdG8gOCBNQi5cIixcbiAgICAgICk7XG4gICAgfVxuICAgIGNvbnN0IGRpZ2VzdCA9IGF3YWl0IGNyeXB0by5zdWJ0bGUuZGlnZXN0KFxuICAgICAgXCJTSEEtMjU2XCIsXG4gICAgICBhd2FpdCBmaWxlLmFycmF5QnVmZmVyKCksXG4gICAgKTtcbiAgICBjb25zdCBzaGEyNTYgPSBBcnJheS5mcm9tKG5ldyBVaW50OEFycmF5KGRpZ2VzdCksIChieXRlKSA9PlxuICAgICAgYnl0ZS50b1N0cmluZygxNikucGFkU3RhcnQoMiwgXCIwXCIpLFxuICAgICkuam9pbihcIlwiKTtcbiAgICBpZiAoXG4gICAgICBpZGVtcG90ZW5jeUtleSAhPT0gdW5kZWZpbmVkICYmXG4gICAgICAhL15bQS1aYS16MC05Xy46LV17OCwxMjh9JC8udGVzdChpZGVtcG90ZW5jeUtleSlcbiAgICApIHtcbiAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcIlRoZSB1cGxvYWQgcmVxdWVzdCBrZXkgaXMgaW52YWxpZC5cIik7XG4gICAgfVxuICAgIGNvbnN0IGRvY3VtZW50ID0gYXdhaXQgdGhpc1t0cmFuc3BvcnRLZXldLmpzb248U291cmNlRG9jdW1lbnQ+KFxuICAgICAgXCIvYXBpL3YxL2RvY3VtZW50c1wiLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7XG4gICAgICAgICAgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsXG4gICAgICAgICAgLi4uKGlkZW1wb3RlbmN5S2V5ID8geyBcIklkZW1wb3RlbmN5LUtleVwiOiBpZGVtcG90ZW5jeUtleSB9IDoge30pLFxuICAgICAgICB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgICAgZmlsZW5hbWU6IGZpbGUubmFtZSxcbiAgICAgICAgICBieXRlX3NpemU6IGZpbGUuc2l6ZSxcbiAgICAgICAgICBzaGEyNTYsXG4gICAgICAgIH0pLFxuICAgICAgfSxcbiAgICApO1xuICAgIHJldHVybiAoXG4gICAgICBhd2FpdCB0aGlzW3RyYW5zcG9ydEtleV0ucmVzcG9uc2UoXG4gICAgICAgIGAvYXBpL3YxL2RvY3VtZW50cy8ke2lkZW50aWZpZXIoZG9jdW1lbnQuaWQpfS9jb250ZW50YCxcbiAgICAgICAgeyBtZXRob2Q6IFwiUFVUXCIsIGJvZHk6IGZpbGUgfSxcbiAgICAgICAgNDAwMDAsXG4gICAgICApXG4gICAgKS5qc29uKCk7XG4gIH0sXG5cbiAgLyoqXG4gICAqIFJlYWQgYSBib3VuZGVkIHBsYWluLXRleHQgc291cmNlIGRvY3VtZW50IHRocm91Z2ggdGhlIG93bmVyLWF1dGhlbnRpY2F0ZWRcbiAgICogY29udGVudCByb3V0ZS4gVGhlIHNlcnZlciByZWNoZWNrcyBvd25lcnNoaXAgYW5kIG9iamVjdCBpbnRlZ3JpdHk7IHRoZVxuICAgKiBicm93c2VyIGluZGVwZW5kZW50bHkgdmVyaWZpZXMgdGhlIHJldHVybmVkIGJ5dGVzIGJlZm9yZSBkZWNvZGluZyBVVEYtOC5cbiAgICovXG4gIGFzeW5jIHJlYWRUZXh0RG9jdW1lbnQoXG4gICAgc291cmNlOiBTb3VyY2VEb2N1bWVudCxcbiAgICBzaWduYWw/OiBBYm9ydFNpZ25hbCxcbiAgKTogUHJvbWlzZTxzdHJpbmc+IHtcbiAgICBpZiAoXG4gICAgICAoc291cmNlLmtpbmQgJiYgc291cmNlLmtpbmQgIT09IFwidHh0XCIpIHx8XG4gICAgICAhc291cmNlLmZpbGVuYW1lLnRvTG93ZXJDYXNlKCkuZW5kc1dpdGgoXCIudHh0XCIpXG4gICAgKSB7XG4gICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICAgIFwiT25seSBwbGFpbi10ZXh0IFRYVCBmaWxlcyBjYW4gYmUgb3BlbmVkIGluIHRoZSBlZGl0b3IuXCIsXG4gICAgICApO1xuICAgIH1cbiAgICBpZiAoXG4gICAgICAhTnVtYmVyLmlzU2FmZUludGVnZXIoc291cmNlLmJ5dGVfc2l6ZSkgfHxcbiAgICAgIHNvdXJjZS5ieXRlX3NpemUgPCAwIHx8XG4gICAgICBzb3VyY2UuYnl0ZV9zaXplID4gTUFYX1RFWFRfQVJUSUZBQ1RfQllURVNcbiAgICApIHtcbiAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcbiAgICAgICAgXCJUaGlzIHRleHQgZmlsZSBpcyB0b28gbGFyZ2UgdG8gcHJldmlldy4gRG93bmxvYWQgaXQgaW5zdGVhZC5cIixcbiAgICAgICk7XG4gICAgfVxuICAgIGlmICghc291cmNlLnNoYTI1NiB8fCAhL15bYS1mMC05XXs2NH0kL2kudGVzdChzb3VyY2Uuc2hhMjU2KSkge1xuICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFxuICAgICAgICBcIlRoaXMgZmlsZSBpcyBtaXNzaW5nIGEgdmFsaWQgaW50ZWdyaXR5IGNoZWNrc3VtLlwiLFxuICAgICAgKTtcbiAgICB9XG4gICAgY29uc3QgaWQgPSBpZGVudGlmaWVyKHNvdXJjZS5pZCk7XG4gICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCB0aGlzW3RyYW5zcG9ydEtleV0ucmVzcG9uc2UoXG4gICAgICBgL2FwaS92MS9kb2N1bWVudHMvJHtpZH0vY29udGVudGAsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gICAgY29uc3QgYnl0ZXMgPSBhd2FpdCByZXNwb25zZS5hcnJheUJ1ZmZlcigpO1xuICAgIGlmIChieXRlcy5ieXRlTGVuZ3RoICE9PSBzb3VyY2UuYnl0ZV9zaXplKSB7XG4gICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICAgIFwiVGhlIGRvd25sb2FkZWQgZmlsZSBzaXplIGRvZXMgbm90IG1hdGNoIGl0cyBzYXZlZCBtZXRhZGF0YS5cIixcbiAgICAgICk7XG4gICAgfVxuICAgIGNvbnN0IGRpZ2VzdCA9IGF3YWl0IGNyeXB0by5zdWJ0bGUuZGlnZXN0KFwiU0hBLTI1NlwiLCBieXRlcyk7XG4gICAgY29uc3QgYWN0dWFsID0gQXJyYXkuZnJvbShuZXcgVWludDhBcnJheShkaWdlc3QpLCAoYnl0ZSkgPT5cbiAgICAgIGJ5dGUudG9TdHJpbmcoMTYpLnBhZFN0YXJ0KDIsIFwiMFwiKSxcbiAgICApLmpvaW4oXCJcIik7XG4gICAgaWYgKGFjdHVhbCAhPT0gc291cmNlLnNoYTI1Ni50b0xvd2VyQ2FzZSgpKSB7XG4gICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICAgIFwiVGhlIGRvd25sb2FkZWQgZmlsZSBmYWlsZWQgaXRzIGludGVncml0eSBjaGVjay4gVXBsb2FkIGl0IGFnYWluLlwiLFxuICAgICAgKTtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBuZXcgVGV4dERlY29kZXIoXCJ1dGYtOFwiLCB7IGZhdGFsOiB0cnVlIH0pLmRlY29kZShieXRlcyk7XG4gICAgfSBjYXRjaCB7XG4gICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICAgIFwiVGhpcyBUWFQgZmlsZSBpcyBub3QgdmFsaWQgVVRGLTggdGV4dCBhbmQgY2Fubm90IGJlIG9wZW5lZCBzYWZlbHkuXCIsXG4gICAgICApO1xuICAgIH1cbiAgfSxcblxuICAvKiogRG93bmxvYWQgYSBzb3VyY2UgZG9jdW1lbnQgdGhyb3VnaCB0aGUgc2FtZS1vcmlnaW4gb3duZXItYXV0aGVudGljYXRlZCByb3V0ZS4gKi9cbiAgYXN5bmMgZG93bmxvYWRTb3VyY2VEb2N1bWVudChcbiAgICBzb3VyY2U6IFNvdXJjZURvY3VtZW50LFxuICAgIHNpZ25hbD86IEFib3J0U2lnbmFsLFxuICApOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBjb25zdCBlbXB0eVRleHQgPVxuICAgICAgc291cmNlLmZpbGVuYW1lLnRvTG93ZXJDYXNlKCkuZW5kc1dpdGgoXCIudHh0XCIpICYmXG4gICAgICAoIXNvdXJjZS5raW5kIHx8IHNvdXJjZS5raW5kID09PSBcInR4dFwiKTtcbiAgICBpZiAoXG4gICAgICAhTnVtYmVyLmlzU2FmZUludGVnZXIoc291cmNlLmJ5dGVfc2l6ZSkgfHxcbiAgICAgIHNvdXJjZS5ieXRlX3NpemUgPCAwIHx8XG4gICAgICAoc291cmNlLmJ5dGVfc2l6ZSA9PT0gMCAmJiAhZW1wdHlUZXh0KSB8fFxuICAgICAgc291cmNlLmJ5dGVfc2l6ZSA+IE1BWF9TT1VSQ0VfRE9DVU1FTlRfQllURVNcbiAgICApIHtcbiAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcbiAgICAgICAgXCJUaGlzIHNvdXJjZSBmaWxlIGV4Y2VlZHMgdGhlIDggTUIgZG93bmxvYWQgbGltaXQuXCIsXG4gICAgICApO1xuICAgIH1cbiAgICBpZiAoc291cmNlLnNoYTI1NiAmJiAhL15bYS1mMC05XXs2NH0kL2kudGVzdChzb3VyY2Uuc2hhMjU2KSkge1xuICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFxuICAgICAgICBcIlRoaXMgZmlsZSBpcyBtaXNzaW5nIGEgdmFsaWQgaW50ZWdyaXR5IGNoZWNrc3VtLlwiLFxuICAgICAgKTtcbiAgICB9XG4gICAgY29uc3QgaWQgPSBpZGVudGlmaWVyKHNvdXJjZS5pZCk7XG4gICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCB0aGlzW3RyYW5zcG9ydEtleV0ucmVzcG9uc2UoXG4gICAgICBgL2FwaS92MS9kb2N1bWVudHMvJHtpZH0vY29udGVudGAsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gICAgY29uc3QgYmxvYiA9IGF3YWl0IHJlc3BvbnNlLmJsb2IoKTtcbiAgICBzaWduYWw/LnRocm93SWZBYm9ydGVkKCk7XG4gICAgaWYgKGJsb2Iuc2l6ZSAhPT0gc291cmNlLmJ5dGVfc2l6ZSkge1xuICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFxuICAgICAgICBcIlRoZSBkb3dubG9hZGVkIGZpbGUgc2l6ZSBkb2VzIG5vdCBtYXRjaCBpdHMgc2F2ZWQgbWV0YWRhdGEuXCIsXG4gICAgICApO1xuICAgIH1cbiAgICBjb25zdCBocmVmID0gVVJMLmNyZWF0ZU9iamVjdFVSTChibG9iKTtcbiAgICBjb25zdCBhbmNob3IgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiYVwiKTtcbiAgICBhbmNob3IuaHJlZiA9IGhyZWY7XG4gICAgYW5jaG9yLmRvd25sb2FkID0gc291cmNlLmZpbGVuYW1lO1xuICAgIGFuY2hvci5yZWwgPSBcIm5vcmVmZXJyZXJcIjtcbiAgICBkb2N1bWVudC5ib2R5LmFwcGVuZChhbmNob3IpO1xuICAgIGFuY2hvci5jbGljaygpO1xuICAgIGFuY2hvci5yZW1vdmUoKTtcbiAgICBzZXRUaW1lb3V0KCgpID0+IFVSTC5yZXZva2VPYmplY3RVUkwoaHJlZiksIDEwMDAwKTtcbiAgfSxcblxuICBhc3luYyBkb3dubG9hZChhcnRpZmFjdDogQXJ0aWZhY3QsIHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgY29uc3QgaWQgPSBpZGVudGlmaWVyKGFydGlmYWN0LmlkKTtcbiAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIHVybDogc3RyaW5nIHwgbnVsbDtcbiAgICAgIGNvbnRlbnRfcGF0aDogc3RyaW5nIHwgbnVsbDtcbiAgICB9PihgL2FwaS92MS9hcnRpZmFjdHMvJHtpZH0vZG93bmxvYWRgLCB7IHNpZ25hbCB9KTtcbiAgICBzaWduYWw/LnRocm93SWZBYm9ydGVkKCk7XG4gICAgbGV0IGhyZWY6IHN0cmluZztcbiAgICBsZXQgcmV2b2tlID0gZmFsc2U7XG4gICAgaWYgKHZhbHVlLnVybCkge1xuICAgICAgY29uc3QgdXJsID0gbmV3IFVSTCh2YWx1ZS51cmwpO1xuICAgICAgaWYgKHVybC5wcm90b2NvbCAhPT0gXCJodHRwczpcIiB8fCB1cmwudXNlcm5hbWUgfHwgdXJsLnBhc3N3b3JkKVxuICAgICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXCJUaGUgZG93bmxvYWQgbGluayBpcyBpbnZhbGlkLlwiKTtcbiAgICAgIGhyZWYgPSB1cmwuaHJlZjtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgZXhwZWN0ZWQgPSBgL2FwaS92MS9hcnRpZmFjdHMvJHtpZH0vY29udGVudGA7XG4gICAgICBpZiAodmFsdWUuY29udGVudF9wYXRoICE9PSBleHBlY3RlZClcbiAgICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFwiVGhlIGRvd25sb2FkIGxpbmsgaXMgaW52YWxpZC5cIik7XG4gICAgICBjb25zdCBibG9iID0gYXdhaXQgKFxuICAgICAgICBhd2FpdCB0aGlzW3RyYW5zcG9ydEtleV0ucmVzcG9uc2UoZXhwZWN0ZWQsIHsgc2lnbmFsIH0pXG4gICAgICApLmJsb2IoKTtcbiAgICAgIHNpZ25hbD8udGhyb3dJZkFib3J0ZWQoKTtcbiAgICAgIGhyZWYgPSBVUkwuY3JlYXRlT2JqZWN0VVJMKGJsb2IpO1xuICAgICAgcmV2b2tlID0gdHJ1ZTtcbiAgICB9XG4gICAgLy8gTmV2ZXIgYXR0YWNoIHRoZSBhY2NvdW50IHRva2VuIHRvIGFuIG9iamVjdC1zdG9yYWdlIFVSTC5cbiAgICBjb25zdCBhbmNob3IgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiYVwiKTtcbiAgICBhbmNob3IuaHJlZiA9IGhyZWY7XG4gICAgYW5jaG9yLmRvd25sb2FkID0gYXJ0aWZhY3QuZmlsZW5hbWU7XG4gICAgYW5jaG9yLnJlbCA9IFwibm9yZWZlcnJlclwiO1xuICAgIGRvY3VtZW50LmJvZHkuYXBwZW5kKGFuY2hvcik7XG4gICAgYW5jaG9yLmNsaWNrKCk7XG4gICAgYW5jaG9yLnJlbW92ZSgpO1xuICAgIGlmIChyZXZva2UpIHNldFRpbWVvdXQoKCkgPT4gVVJMLnJldm9rZU9iamVjdFVSTChocmVmKSwgMTAwMDApO1xuICB9LFxuXG4gIC8qKlxuICAgKiBSZWFkIGEgYm91bmRlZCB0ZXh0IGFydGlmYWN0IHRocm91Z2ggdGhlIGF1dGhlbnRpY2F0ZWQgb3duZXItc2NvcGVkIEFQSS5cbiAgICogU2lnbmVkIG9iamVjdC1zdG9yYWdlIFVSTHMgYXJlIGRlbGliZXJhdGVseSBpZ25vcmVkOiB0aGUgY29udGVudCByb3V0ZVxuICAgKiByZWNoZWNrcyBvd25lcnNoaXAgYW5kIGludGVncml0eSB3aXRob3V0IGV4cG9zaW5nIGEgYmVhcmVyIHRva2VuIG9mZi1vcmlnaW4uXG4gICAqL1xuICBhc3luYyByZWFkVGV4dEFydGlmYWN0KFxuICAgIGFydGlmYWN0OiBBcnRpZmFjdCxcbiAgICBzaWduYWw/OiBBYm9ydFNpZ25hbCxcbiAgKTogUHJvbWlzZTxzdHJpbmc+IHtcbiAgICBpZiAoIWlzVGV4dEFydGlmYWN0KGFydGlmYWN0KSlcbiAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcbiAgICAgICAgXCJPbmx5IHBsYWluLXRleHQgYW5kIE1hcmtkb3duIGZpbGVzIGNhbiBiZSBvcGVuZWQgaW4gdGhlIGVkaXRvci5cIixcbiAgICAgICk7XG4gICAgaWYgKFxuICAgICAgIU51bWJlci5pc1NhZmVJbnRlZ2VyKGFydGlmYWN0LmJ5dGVfc2l6ZSkgfHxcbiAgICAgIGFydGlmYWN0LmJ5dGVfc2l6ZSA8IDAgfHxcbiAgICAgIGFydGlmYWN0LmJ5dGVfc2l6ZSA+IE1BWF9URVhUX0FSVElGQUNUX0JZVEVTXG4gICAgKSB7XG4gICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICAgIFwiVGhpcyB0ZXh0IGZpbGUgaXMgdG9vIGxhcmdlIHRvIHByZXZpZXcuIERvd25sb2FkIGl0IGluc3RlYWQuXCIsXG4gICAgICApO1xuICAgIH1cbiAgICBpZiAoIS9eW2EtZjAtOV17NjR9JC9pLnRlc3QoYXJ0aWZhY3Quc2hhMjU2KSlcbiAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcbiAgICAgICAgXCJUaGlzIGZpbGUgaXMgbWlzc2luZyBhIHZhbGlkIGludGVncml0eSBjaGVja3N1bS5cIixcbiAgICAgICk7XG4gICAgY29uc3QgaWQgPSBpZGVudGlmaWVyKGFydGlmYWN0LmlkKTtcbiAgICBjb25zdCBleHBlY3RlZCA9IGAvYXBpL3YxL2FydGlmYWN0cy8ke2lkfS9jb250ZW50YDtcbiAgICBjb25zdCBtZXRhZGF0YSA9IGF3YWl0IHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIHVybDogc3RyaW5nIHwgbnVsbDtcbiAgICAgIGNvbnRlbnRfcGF0aDogc3RyaW5nIHwgbnVsbDtcbiAgICB9PihgL2FwaS92MS9hcnRpZmFjdHMvJHtpZH0vZG93bmxvYWRgLCB7IHNpZ25hbCB9KTtcbiAgICBpZiAobWV0YWRhdGEuY29udGVudF9wYXRoICE9PSBudWxsICYmIG1ldGFkYXRhLmNvbnRlbnRfcGF0aCAhPT0gZXhwZWN0ZWQpIHtcbiAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcbiAgICAgICAgXCJUaGUgYXJ0aWZhY3QgY29udGVudCByb3V0ZSBkaWQgbm90IG1hdGNoIHRoaXMgZmlsZS5cIixcbiAgICAgICk7XG4gICAgfVxuICAgIGlmIChtZXRhZGF0YS51cmwgPT09IG51bGwgJiYgbWV0YWRhdGEuY29udGVudF9wYXRoICE9PSBleHBlY3RlZCkge1xuICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFxuICAgICAgICBcIlRoZSBvd25lci1hdXRoZW50aWNhdGVkIGNvbnRlbnQgcm91dGUgaXMgdW5hdmFpbGFibGUgZm9yIHRoaXMgZmlsZS5cIixcbiAgICAgICk7XG4gICAgfVxuICAgIGlmIChcbiAgICAgIG1ldGFkYXRhLnVybCAhPT0gbnVsbCAmJlxuICAgICAgKHR5cGVvZiBtZXRhZGF0YS51cmwgIT09IFwic3RyaW5nXCIgfHwgIW1ldGFkYXRhLnVybClcbiAgICApIHtcbiAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcIlRoZSBhcnRpZmFjdCBkb3dubG9hZCBtZXRhZGF0YSBpcyBpbnZhbGlkLlwiKTtcbiAgICB9XG5cbiAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IHRoaXNbdHJhbnNwb3J0S2V5XS5yZXNwb25zZShcbiAgICAgIGV4cGVjdGVkLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICAgIDI1MDAwLFxuICAgICk7XG4gICAgY29uc3QgZXhwZWN0ZWRNaW1lID0gYXJ0aWZhY3QuY29udGVudF90eXBlXG4gICAgICAuc3BsaXQoXCI7XCIpWzBdXG4gICAgICA/LnRyaW0oKVxuICAgICAgLnRvTG93ZXJDYXNlKCk7XG4gICAgY29uc3QgcmVzcG9uc2VNaW1lID0gcmVzcG9uc2UuaGVhZGVyc1xuICAgICAgLmdldChcImNvbnRlbnQtdHlwZVwiKVxuICAgICAgPy5zcGxpdChcIjtcIilbMF1cbiAgICAgID8udHJpbSgpXG4gICAgICAudG9Mb3dlckNhc2UoKTtcbiAgICBpZiAoXG4gICAgICAhZXhwZWN0ZWRNaW1lIHx8XG4gICAgICAhVEVYVF9BUlRJRkFDVF9UWVBFUy5oYXMoZXhwZWN0ZWRNaW1lKSB8fFxuICAgICAgcmVzcG9uc2VNaW1lICE9PSBleHBlY3RlZE1pbWVcbiAgICApIHtcbiAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcbiAgICAgICAgXCJUaGUgc2VydmVyIHJldHVybmVkIGEgZGlmZmVyZW50IGZpbGUgdHlwZS4gRG93bmxvYWQgaXQgaW5zdGVhZC5cIixcbiAgICAgICk7XG4gICAgfVxuICAgIGNvbnN0IGJ5dGVzID0gbmV3IFVpbnQ4QXJyYXkoYXdhaXQgcmVzcG9uc2UuYXJyYXlCdWZmZXIoKSk7XG4gICAgaWYgKFxuICAgICAgYnl0ZXMuYnl0ZUxlbmd0aCAhPT0gYXJ0aWZhY3QuYnl0ZV9zaXplIHx8XG4gICAgICBieXRlcy5ieXRlTGVuZ3RoID4gTUFYX1RFWFRfQVJUSUZBQ1RfQllURVNcbiAgICApIHtcbiAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcbiAgICAgICAgXCJUaGUgdGV4dCBmaWxlIHNpemUgZGlkIG5vdCBtYXRjaCBpdHMgc2F2ZWQgbWV0YWRhdGEuXCIsXG4gICAgICApO1xuICAgIH1cbiAgICBpZiAoIWdsb2JhbFRoaXMuY3J5cHRvPy5zdWJ0bGUpXG4gICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICAgIFwiVGhpcyBicm93c2VyIGNhbm5vdCB2ZXJpZnkgdGhlIGZpbGUuIERvd25sb2FkIGl0IGluc3RlYWQuXCIsXG4gICAgICApO1xuICAgIGNvbnN0IGRpZ2VzdCA9IGF3YWl0IGdsb2JhbFRoaXMuY3J5cHRvLnN1YnRsZS5kaWdlc3QoXCJTSEEtMjU2XCIsIGJ5dGVzKTtcbiAgICBjb25zdCBhY3R1YWxTaGEyNTYgPSBBcnJheS5mcm9tKG5ldyBVaW50OEFycmF5KGRpZ2VzdCksIChieXRlKSA9PlxuICAgICAgYnl0ZS50b1N0cmluZygxNikucGFkU3RhcnQoMiwgXCIwXCIpLFxuICAgICkuam9pbihcIlwiKTtcbiAgICBpZiAoYWN0dWFsU2hhMjU2ICE9PSBhcnRpZmFjdC5zaGEyNTYudG9Mb3dlckNhc2UoKSkge1xuICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFxuICAgICAgICBcIlRoaXMgZmlsZSBmYWlsZWQgaXRzIGludGVncml0eSBjaGVjay4gRG93bmxvYWQgaXQgYWdhaW4uXCIsXG4gICAgICApO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgcmV0dXJuIG5ldyBUZXh0RGVjb2RlcihcInV0Zi04XCIsIHsgZmF0YWw6IHRydWUgfSkuZGVjb2RlKGJ5dGVzKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcbiAgICAgICAgXCJUaGlzIGZpbGUgaXMgbm90IHZhbGlkIFVURi04IHRleHQgYW5kIGNhbm5vdCBiZSBwcmV2aWV3ZWQuXCIsXG4gICAgICApO1xuICAgIH1cbiAgfSxcbn0gc2F0aXNmaWVzIFRoaXNUeXBlPEVuZHBvaW50Q29udGV4dD47XG4iLCAiaW1wb3J0IHtcbiAgdHJhbnNwb3J0S2V5LFxuICBXb3Jrc3BhY2VFcnJvcixcbiAgdHlwZSBFbmRwb2ludENvbnRleHQsXG4gIHR5cGUgV29ya3NwYWNlVHJhbnNwb3J0LFxufSBmcm9tIFwiLi4vdHJhbnNwb3J0XCI7XG5pbXBvcnQgeyBpZGVudGlmaWVyIH0gZnJvbSBcIi4uL3ZhbGlkYXRpb25cIjtcbmltcG9ydCB0eXBlIHtcbiAgVGFza1N0YXRlLFxuICBDb3dvcmtlclRhc2ssXG4gIFRhc2tJbnB1dCxcbiAgUHJvZ3Jlc3NFdmVudCxcbn0gZnJvbSBcIi4uL3dvcmstdHlwZXNcIjtcblxuZXhwb3J0IGNvbnN0IHRlcm1pbmFsID0gKHN0YXRlOiBUYXNrU3RhdGUpID0+XG4gIFtcImNvbXBsZXRlZFwiLCBcIm5lZWRzX2lucHV0XCIsIFwiZmFpbGVkXCIsIFwiY2FuY2VsbGVkXCJdLmluY2x1ZGVzKHN0YXRlKTtcblxuZXhwb3J0IGZ1bmN0aW9uIHBhcnNlUHJvZ3Jlc3MoZnJhbWU6IHN0cmluZyk6IFByb2dyZXNzRXZlbnQgfCBudWxsIHtcbiAgY29uc3QgZGF0YSA9IGZyYW1lXG4gICAgLnNwbGl0KFwiXFxuXCIpXG4gICAgLmZpbHRlcigobGluZSkgPT4gbGluZS5zdGFydHNXaXRoKFwiZGF0YTpcIikpXG4gICAgLm1hcCgobGluZSkgPT4gbGluZS5zbGljZSg1KS50cmltKCkpXG4gICAgLmpvaW4oXCJcXG5cIik7XG4gIGlmICghZGF0YSkgcmV0dXJuIG51bGw7XG4gIGNvbnN0IHZhbHVlID0gSlNPTi5wYXJzZShkYXRhKSBhcyBQcm9ncmVzc0V2ZW50O1xuICBpZiAoXG4gICAgIU51bWJlci5pc1NhZmVJbnRlZ2VyKHZhbHVlLnNlcXVlbmNlKSB8fFxuICAgIHZhbHVlLnNlcXVlbmNlIDwgMSB8fFxuICAgIHR5cGVvZiB2YWx1ZS5tZXNzYWdlICE9PSBcInN0cmluZ1wiIHx8XG4gICAgdHlwZW9mIHZhbHVlLnBoYXNlICE9PSBcInN0cmluZ1wiIHx8XG4gICAgIVtcbiAgICAgIFwicXVldWVkXCIsXG4gICAgICBcInJ1bm5pbmdcIixcbiAgICAgIFwiY2FuY2VsbGluZ1wiLFxuICAgICAgXCJjb21wbGV0ZWRcIixcbiAgICAgIFwibmVlZHNfaW5wdXRcIixcbiAgICAgIFwiZmFpbGVkXCIsXG4gICAgICBcImNhbmNlbGxlZFwiLFxuICAgIF0uaW5jbHVkZXModmFsdWUuc3RhdGUpXG4gICkge1xuICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcIlRoZSBwcm9ncmVzcyBjb25uZWN0aW9uIHdhcyBpbnRlcnJ1cHRlZC5cIik7XG4gIH1cbiAgcmV0dXJuIHZhbHVlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcGF1c2UobXM6IG51bWJlciwgc2lnbmFsOiBBYm9ydFNpZ25hbCkge1xuICByZXR1cm4gbmV3IFByb21pc2U8dm9pZD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGlmIChzaWduYWwuYWJvcnRlZCkge1xuICAgICAgcmVqZWN0KG5ldyBET01FeGNlcHRpb24oXCJBYm9ydGVkXCIsIFwiQWJvcnRFcnJvclwiKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IGRvbmUgPSAoKSA9PiB7XG4gICAgICBzaWduYWwucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImFib3J0XCIsIGNhbmNlbCk7XG4gICAgICByZXNvbHZlKCk7XG4gICAgfTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoZG9uZSwgbXMpO1xuICAgIGNvbnN0IGNhbmNlbCA9ICgpID0+IHtcbiAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICBzaWduYWwucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImFib3J0XCIsIGNhbmNlbCk7XG4gICAgICByZWplY3QobmV3IERPTUV4Y2VwdGlvbihcIkFib3J0ZWRcIiwgXCJBYm9ydEVycm9yXCIpKTtcbiAgICB9O1xuICAgIHNpZ25hbC5hZGRFdmVudExpc3RlbmVyKFwiYWJvcnRcIiwgY2FuY2VsLCB7IG9uY2U6IHRydWUgfSk7XG4gIH0pO1xufVxuXG5hc3luYyBmdW5jdGlvbiBzdHJlYW1UYXNrUHJvZ3Jlc3MoXG4gIHRyYW5zcG9ydDogV29ya3NwYWNlVHJhbnNwb3J0LFxuICBpZDogc3RyaW5nLFxuICBhZnRlcjogbnVtYmVyLFxuICBzaWduYWw6IEFib3J0U2lnbmFsLFxuICByZWNlaXZlOiAoZXZlbnQ6IFByb2dyZXNzRXZlbnQpID0+IHZvaWQsXG4pIHtcbiAgY29uc3QgY29udHJvbGxlciA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgYWJvcnQgPSAoKSA9PiBjb250cm9sbGVyLmFib3J0KCk7XG4gIHNpZ25hbC5hZGRFdmVudExpc3RlbmVyKFwiYWJvcnRcIiwgYWJvcnQsIHsgb25jZTogdHJ1ZSB9KTtcbiAgaWYgKHNpZ25hbC5hYm9ydGVkKSBjb250cm9sbGVyLmFib3J0KCk7XG4gIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dChhYm9ydCwgMzAwMDApO1xuICBsZXQgcmVhZGVyOiBSZWFkYWJsZVN0cmVhbURlZmF1bHRSZWFkZXI8VWludDhBcnJheT4gfCB1bmRlZmluZWQ7XG4gIHRyeSB7XG4gICAgY29uc3QgcmVxdWVzdCA9IGF3YWl0IHRyYW5zcG9ydC5yZXF1ZXN0KFxuICAgICAgYC9hcGkvdjEvdGFza3MvJHtpZGVudGlmaWVyKGlkKX0vZXZlbnRzP3N0cmVhbT10cnVlJmFmdGVyPSR7YWZ0ZXJ9YCxcbiAgICAgIHsgaGVhZGVyczogeyBBY2NlcHQ6IFwidGV4dC9ldmVudC1zdHJlYW1cIiB9LCBzaWduYWw6IGNvbnRyb2xsZXIuc2lnbmFsIH0sXG4gICAgKTtcbiAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGZldGNoKHJlcXVlc3QudXJsLCByZXF1ZXN0Lm9wdGlvbnMpO1xuICAgIGlmIChcbiAgICAgICFyZXNwb25zZS5vayB8fFxuICAgICAgIXJlc3BvbnNlLmhlYWRlcnMuZ2V0KFwiQ29udGVudC1UeXBlXCIpPy5pbmNsdWRlcyhcInRleHQvZXZlbnQtc3RyZWFtXCIpIHx8XG4gICAgICAhcmVzcG9uc2UuYm9keVxuICAgICkge1xuICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFwiUmVjb25uZWN0aW5nIHRvIHlvdXIgdGFza1x1MjAyNlwiLCByZXNwb25zZS5zdGF0dXMpO1xuICAgIH1cbiAgICByZWFkZXIgPSByZXNwb25zZS5ib2R5LmdldFJlYWRlcigpO1xuICAgIGNvbnN0IGRlY29kZXIgPSBuZXcgVGV4dERlY29kZXIoKTtcbiAgICBsZXQgYnVmZmVyID0gXCJcIjtcbiAgICBmb3IgKDs7KSB7XG4gICAgICBjb25zdCB7IHZhbHVlLCBkb25lIH0gPSBhd2FpdCByZWFkZXIucmVhZCgpO1xuICAgICAgaWYgKGRvbmUpIGJyZWFrO1xuICAgICAgYnVmZmVyICs9IGRlY29kZXIuZGVjb2RlKHZhbHVlLCB7IHN0cmVhbTogdHJ1ZSB9KTtcbiAgICAgIGlmIChidWZmZXIubGVuZ3RoID4gNjU1MzYpXG4gICAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcIlByb2dyZXNzIHJlc3BvbnNlIHdhcyB0b28gbGFyZ2UuXCIpO1xuICAgICAgbGV0IGJvdW5kYXJ5OiBudW1iZXI7XG4gICAgICB3aGlsZSAoKGJvdW5kYXJ5ID0gYnVmZmVyLmluZGV4T2YoXCJcXG5cXG5cIikpID49IDApIHtcbiAgICAgICAgY29uc3QgZXZlbnQgPSBwYXJzZVByb2dyZXNzKGJ1ZmZlci5zbGljZSgwLCBib3VuZGFyeSkpO1xuICAgICAgICBidWZmZXIgPSBidWZmZXIuc2xpY2UoYm91bmRhcnkgKyAyKTtcbiAgICAgICAgaWYgKGV2ZW50KSByZWNlaXZlKGV2ZW50KTtcbiAgICAgIH1cbiAgICB9XG4gIH0gZmluYWxseSB7XG4gICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICBzaWduYWwucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImFib3J0XCIsIGFib3J0KTtcbiAgICBhd2FpdCByZWFkZXI/LmNhbmNlbCgpLmNhdGNoKCgpID0+IHVuZGVmaW5lZCk7XG4gIH1cbn1cblxuZXhwb3J0IGNvbnN0IHRhc2tzRW5kcG9pbnRzID0ge1xuICBsaXN0KHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHsgdGFza3M6IENvd29ya2VyVGFza1tdIH0+KFwiL2FwaS92MS90YXNrc1wiLCB7XG4gICAgICBzaWduYWwsXG4gICAgfSk7XG4gIH0sXG5cbiAgdGFzayhpZDogc3RyaW5nLCBzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxDb3dvcmtlclRhc2s+KFxuICAgICAgYC9hcGkvdjEvdGFza3MvJHtpZGVudGlmaWVyKGlkKX1gLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICApO1xuICB9LFxuXG4gIGNhbmNlbChpZDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPENvd29ya2VyVGFzaz4oXG4gICAgICBgL2FwaS92MS90YXNrcy8ke2lkZW50aWZpZXIoaWQpfS9jYW5jZWxgLFxuICAgICAgeyBtZXRob2Q6IFwiUE9TVFwiIH0sXG4gICAgKTtcbiAgfSxcblxuICBjcmVhdGUoaW5wdXQ6IFRhc2tJbnB1dCwga2V5OiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248Q293b3JrZXJUYXNrPihcIi9hcGkvdjEvdGFza3NcIiwge1xuICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsIFwiSWRlbXBvdGVuY3ktS2V5XCI6IGtleSB9LFxuICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoaW5wdXQpLFxuICAgIH0pO1xuICB9LFxuXG4gIGFzeW5jIHdhdGNoKFxuICAgIGlkOiBzdHJpbmcsXG4gICAgc2lnbmFsOiBBYm9ydFNpZ25hbCxcbiAgICBzbmFwc2hvdDogKHRhc2s6IENvd29ya2VyVGFzaykgPT4gdm9pZCxcbiAgICBwcm9ncmVzczogKGV2ZW50OiBQcm9ncmVzc0V2ZW50KSA9PiB2b2lkLFxuICAgIGNvbm5lY3Rpb246IChtZXNzYWdlOiBzdHJpbmcpID0+IHZvaWQsXG4gICkge1xuICAgIGxldCBjdXJzb3IgPSAwO1xuICAgIHdoaWxlICghc2lnbmFsLmFib3J0ZWQpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHRhc2sgPSBhd2FpdCB0aGlzLnRhc2soaWQsIHNpZ25hbCk7XG4gICAgICAgIGlmIChzaWduYWwuYWJvcnRlZCkgcmV0dXJuO1xuICAgICAgICBjdXJzb3IgPSBNYXRoLm1heChjdXJzb3IsIHRhc2suZXZlbnRfc2VxdWVuY2UpO1xuICAgICAgICBzbmFwc2hvdCh0YXNrKTtcbiAgICAgICAgY29ubmVjdGlvbihcIlwiKTtcbiAgICAgICAgaWYgKHRlcm1pbmFsKHRhc2suc3RhdGUpKSByZXR1cm47XG4gICAgICAgIGF3YWl0IHN0cmVhbVRhc2tQcm9ncmVzcyhcbiAgICAgICAgICB0aGlzW3RyYW5zcG9ydEtleV0sXG4gICAgICAgICAgaWQsXG4gICAgICAgICAgY3Vyc29yLFxuICAgICAgICAgIHNpZ25hbCxcbiAgICAgICAgICAoZXZlbnQpID0+IHtcbiAgICAgICAgICAgIGlmIChzaWduYWwuYWJvcnRlZCB8fCBldmVudC5zZXF1ZW5jZSA8PSBjdXJzb3IpIHJldHVybjtcbiAgICAgICAgICAgIGN1cnNvciA9IGV2ZW50LnNlcXVlbmNlO1xuICAgICAgICAgICAgcHJvZ3Jlc3MoZXZlbnQpO1xuICAgICAgICAgIH0sXG4gICAgICAgICk7XG4gICAgICAgIGF3YWl0IHBhdXNlKDcwMCwgc2lnbmFsKTtcbiAgICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICAgIGlmIChzaWduYWwuYWJvcnRlZCkgcmV0dXJuO1xuICAgICAgICBpZiAoXG4gICAgICAgICAgZXJyb3IgaW5zdGFuY2VvZiBXb3Jrc3BhY2VFcnJvciAmJlxuICAgICAgICAgIFs0MDEsIDQwNF0uaW5jbHVkZXMoZXJyb3Iuc3RhdHVzKVxuICAgICAgICApIHtcbiAgICAgICAgICBjb25uZWN0aW9uKGVycm9yLm1lc3NhZ2UpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBjb25uZWN0aW9uKFwiUmVjb25uZWN0aW5nLiBZb3VyIHRhc2sgY29udGludWVzIGluIHRoZSBiYWNrZ3JvdW5kLlwiKTtcbiAgICAgICAgLy8gRmV0Y2hpbmcgdGhlIHNuYXBzaG90IGF0IHRoZSB0b3Agb2YgdGhlIGxvb3AgaXMgdGhlIHBvbGxpbmcgZmFsbGJhY2suXG4gICAgICAgIGF3YWl0IHBhdXNlKDQwMDAsIHNpZ25hbCkuY2F0Y2goKCkgPT4gdW5kZWZpbmVkKTtcbiAgICAgIH1cbiAgICB9XG4gIH0sXG59IHNhdGlzZmllcyBUaGlzVHlwZTxcbiAgRW5kcG9pbnRDb250ZXh0ICYge1xuICAgIHRhc2soaWQ6IHN0cmluZywgc2lnbmFsPzogQWJvcnRTaWduYWwpOiBQcm9taXNlPENvd29ya2VyVGFzaz47XG4gIH1cbj47XG4iLCAiaW1wb3J0IHsgd29ya3NwYWNlRW5kcG9pbnRzIH0gZnJvbSBcIi4vZW5kcG9pbnRzL3dvcmtzcGFjZVwiO1xuaW1wb3J0IHsgY29udmVyc2F0aW9uc0VuZHBvaW50cyB9IGZyb20gXCIuL2VuZHBvaW50cy9jb252ZXJzYXRpb25zXCI7XG5pbXBvcnQgeyBwcm9qZWN0c0VuZHBvaW50cyB9IGZyb20gXCIuL2VuZHBvaW50cy9wcm9qZWN0c1wiO1xuaW1wb3J0IHsgZmx5RW5kcG9pbnRzIH0gZnJvbSBcIi4vZW5kcG9pbnRzL2ZseVwiO1xuaW1wb3J0IHsgZ2l0aHViRW5kcG9pbnRzIH0gZnJvbSBcIi4vZW5kcG9pbnRzL2dpdGh1YlwiO1xuaW1wb3J0IHsgY29ubmVjdGlvbnNFbmRwb2ludHMgfSBmcm9tIFwiLi9lbmRwb2ludHMvY29ubmVjdGlvbnNcIjtcbmltcG9ydCB7IGJyb3dzZXJFbmRwb2ludHMgfSBmcm9tIFwiLi9lbmRwb2ludHMvYnJvd3NlclwiO1xuaW1wb3J0IHsgc2FuZGJveEVuZHBvaW50cyB9IGZyb20gXCIuL2VuZHBvaW50cy9zYW5kYm94XCI7XG5pbXBvcnQgeyBhY3Rpb25zRW5kcG9pbnRzIH0gZnJvbSBcIi4vZW5kcG9pbnRzL2FjdGlvbnNcIjtcbmltcG9ydCB7IHRyYW5zYWN0aW9uc0VuZHBvaW50cyB9IGZyb20gXCIuL2VuZHBvaW50cy90cmFuc2FjdGlvbnNcIjtcbmltcG9ydCB7IG5lZ290aWF0aW9uc0VuZHBvaW50cyB9IGZyb20gXCIuL2VuZHBvaW50cy9uZWdvdGlhdGlvbnNcIjtcbmltcG9ydCB7IGdvYWxzRW5kcG9pbnRzIH0gZnJvbSBcIi4vZW5kcG9pbnRzL2dvYWxzXCI7XG5pbXBvcnQgeyBhdXRvbWF0aW9uc0VuZHBvaW50cyB9IGZyb20gXCIuL2VuZHBvaW50cy9hdXRvbWF0aW9uc1wiO1xuaW1wb3J0IHsgbm90aWZpY2F0aW9uc0VuZHBvaW50cyB9IGZyb20gXCIuL2VuZHBvaW50cy9ub3RpZmljYXRpb25zXCI7XG5pbXBvcnQgeyBtZW1vcnlFbmRwb2ludHMgfSBmcm9tIFwiLi9lbmRwb2ludHMvbWVtb3J5XCI7XG5pbXBvcnQgeyBhZ2VudHNFbmRwb2ludHMgfSBmcm9tIFwiLi9lbmRwb2ludHMvYWdlbnRzXCI7XG5pbXBvcnQgeyBkb2N1bWVudHNFbmRwb2ludHMgfSBmcm9tIFwiLi9lbmRwb2ludHMvZG9jdW1lbnRzXCI7XG5pbXBvcnQgeyB0YXNrc0VuZHBvaW50cyB9IGZyb20gXCIuL2VuZHBvaW50cy90YXNrc1wiO1xuaW1wb3J0IHsgdHJhbnNwb3J0S2V5LCBXb3Jrc3BhY2VUcmFuc3BvcnQgfSBmcm9tIFwiLi90cmFuc3BvcnRcIjtcblxuZXhwb3J0IHsgaXNUZXh0QXJ0aWZhY3QgfSBmcm9tIFwiLi9lbmRwb2ludHMvZG9jdW1lbnRzXCI7XG5leHBvcnQgeyBwYXJzZVByb2dyZXNzLCBwYXVzZSwgdGVybWluYWwgfSBmcm9tIFwiLi9lbmRwb2ludHMvdGFza3NcIjtcbmV4cG9ydCB7IHRydXN0ZWRCYXNlLCBXb3Jrc3BhY2VFcnJvciB9IGZyb20gXCIuL3RyYW5zcG9ydFwiO1xuZXhwb3J0IHsgc291cmNlTGluayB9IGZyb20gXCIuL3ZhbGlkYXRpb25cIjtcblxuZXhwb3J0IGNsYXNzIENvd29ya2VyQ2xpZW50IHtcbiAgcmVhZG9ubHkgW3RyYW5zcG9ydEtleV06IFdvcmtzcGFjZVRyYW5zcG9ydDtcblxuICBjb25zdHJ1Y3RvcihiYXNlOiBzdHJpbmcsIGdldFRva2VuOiAoKSA9PiBQcm9taXNlPHN0cmluZyB8IG51bGw+KSB7XG4gICAgdGhpc1t0cmFuc3BvcnRLZXldID0gbmV3IFdvcmtzcGFjZVRyYW5zcG9ydChiYXNlLCBnZXRUb2tlbik7XG4gIH1cbn1cblxuY29uc3QgZW5kcG9pbnRzID0ge1xuICAuLi53b3Jrc3BhY2VFbmRwb2ludHMsXG4gIC4uLmNvbnZlcnNhdGlvbnNFbmRwb2ludHMsXG4gIC4uLnByb2plY3RzRW5kcG9pbnRzLFxuICAuLi5mbHlFbmRwb2ludHMsXG4gIC4uLmdpdGh1YkVuZHBvaW50cyxcbiAgLi4uY29ubmVjdGlvbnNFbmRwb2ludHMsXG4gIC4uLmJyb3dzZXJFbmRwb2ludHMsXG4gIC4uLnNhbmRib3hFbmRwb2ludHMsXG4gIC4uLmFjdGlvbnNFbmRwb2ludHMsXG4gIC4uLnRyYW5zYWN0aW9uc0VuZHBvaW50cyxcbiAgLi4ubmVnb3RpYXRpb25zRW5kcG9pbnRzLFxuICAuLi5nb2Fsc0VuZHBvaW50cyxcbiAgLi4uYXV0b21hdGlvbnNFbmRwb2ludHMsXG4gIC4uLm5vdGlmaWNhdGlvbnNFbmRwb2ludHMsXG4gIC4uLm1lbW9yeUVuZHBvaW50cyxcbiAgLi4uYWdlbnRzRW5kcG9pbnRzLFxuICAuLi5kb2N1bWVudHNFbmRwb2ludHMsXG4gIC4uLnRhc2tzRW5kcG9pbnRzLFxufTtcbnR5cGUgRW5kcG9pbnRzID0gdHlwZW9mIGVuZHBvaW50cztcblxuZXhwb3J0IGludGVyZmFjZSBDb3dvcmtlckNsaWVudCBleHRlbmRzIEVuZHBvaW50cyB7fVxuXG4vLyBQcmVzZXJ2ZSB0aGUgY2xhc3MgcHJvdG90eXBlIGFuZCBpdHMgbWV0aG9kIGRlc2NyaXB0b3JzIGZvciBleGlzdGluZyBjYWxsZXJzLlxuZm9yIChjb25zdCBbbmFtZSwgbWV0aG9kXSBvZiBPYmplY3QuZW50cmllcyhlbmRwb2ludHMpKSB7XG4gIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShDb3dvcmtlckNsaWVudC5wcm90b3R5cGUsIG5hbWUsIHtcbiAgICB2YWx1ZTogbWV0aG9kLFxuICAgIGNvbmZpZ3VyYWJsZTogdHJ1ZSxcbiAgICB3cml0YWJsZTogdHJ1ZSxcbiAgfSk7XG59XG4iXSwKICAibWFwcGluZ3MiOiAiO0FBQUEsT0FBTyxVQUFVO0FBQ2pCLE9BQU8sWUFBWTtBQUNuQixTQUFTLGtCQUFrQjs7O0FDRnBCLElBQU0sNkJBQTZCO0FBS25DLElBQU0sb0JBQU4sY0FBZ0MsTUFBTTtBQUFBLEVBQ2xDLFdBQVc7QUFBQSxFQUNYO0FBQUEsRUFFVCxZQUFZLFdBQW1CO0FBQzdCLFVBQU0sa0VBQWtFO0FBQ3hFLFNBQUssT0FBTztBQUNaLFNBQUssWUFBWTtBQUFBLEVBQ25CO0FBQ0Y7QUFFQSxlQUFzQixpQkFDcEIsS0FDQSxVQUF1QixDQUFDLEdBQ3hCLFlBQVksNEJBQ087QUFDbkIsU0FBTztBQUFBLElBQ0w7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0EsT0FBTyxhQUFhO0FBR2xCLFlBQU0sU0FBUyxNQUFNLEVBQUUsWUFBWTtBQUNuQyxhQUFPO0FBQUEsSUFDVDtBQUFBLEVBQ0Y7QUFDRjtBQUdBLGVBQXNCLDJCQUNwQixLQUNBLFNBQ0EsV0FDQSxTQUNZO0FBQ1osUUFBTSxvQkFBb0IsSUFBSSxnQkFBZ0I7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
