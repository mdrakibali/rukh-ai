// ../../packages/coworker-ui/src/actions.test.ts
import test from "node:test";
import assert from "node:assert/strict";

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

// ../../packages/coworker-ui/src/googleCallback.ts
var isGoogleCallbackRoute = typeof window !== "undefined" && window.location.pathname === "/oauth/google/callback";
var callback = isGoogleCallbackRoute ? new URLSearchParams(window.location.search) : null;
if (isGoogleCallbackRoute) window.history.replaceState(null, "", "/");
function googleAuthorizationURL(value, state, origin) {
  const url = new URL(value);
  const redirect = new URL(url.searchParams.get("redirect_uri") ?? "");
  if (url.origin !== "https://accounts.google.com" || url.pathname !== "/o/oauth2/v2/auth" || url.username || url.password || url.hash || url.searchParams.get("state") !== state || !/^[A-Za-z0-9_-]{43}$/.test(state) || redirect.origin !== origin || redirect.pathname !== "/oauth/google/callback" || redirect.search || redirect.hash) {
    throw new WorkspaceError(
      "The Google connection redirect is not configured for this site."
    );
  }
  return url.href;
}

// ../../packages/coworker-ui/src/microsoftCallback.ts
var isMicrosoftCallbackRoute = typeof window !== "undefined" && window.location.pathname === "/oauth/microsoft/callback";
var callback2 = isMicrosoftCallbackRoute ? new URLSearchParams(window.location.search) : null;
if (isMicrosoftCallbackRoute) {
  window.history.replaceState(null, "", "/");
}
function microsoftAuthorizationURL(value, state, origin) {
  const url = new URL(value);
  const redirect = new URL(url.searchParams.get("redirect_uri") ?? "");
  const tenantPath = /^\/[A-Za-z0-9.-]{1,200}\/oauth2\/v2\.0\/authorize$/;
  if (url.protocol !== "https:" || url.hostname !== "login.microsoftonline.com" || !tenantPath.test(url.pathname) || url.username || url.password || url.hash || url.searchParams.get("state") !== state || !/^[A-Za-z0-9_-]{43}$/.test(state) || redirect.origin !== origin || redirect.pathname !== "/oauth/microsoft/callback" || redirect.search || redirect.hash) {
    throw new WorkspaceError(
      "The Microsoft connection redirect is not configured for this site."
    );
  }
  return url.href;
}

// ../../packages/coworker-ui/src/linkedinCallback.ts
var isLinkedInCallbackRoute = typeof window !== "undefined" && window.location.pathname === "/oauth/linkedin/callback";
var callback3 = isLinkedInCallbackRoute ? new URLSearchParams(window.location.search) : null;
if (isLinkedInCallbackRoute) {
  window.history.replaceState(null, "", "/");
}
function linkedInAuthorizationURL(value, state, origin) {
  const url = new URL(value);
  const redirect = new URL(url.searchParams.get("redirect_uri") ?? "");
  if (url.protocol !== "https:" || url.hostname !== "www.linkedin.com" || url.pathname !== "/oauth/v2/authorization" || url.username || url.password || url.hash || url.searchParams.get("state") !== state || !/^[A-Za-z0-9_-]{43}$/.test(state) || redirect.origin !== origin || redirect.pathname !== "/oauth/linkedin/callback" || redirect.search || redirect.hash) {
    throw new WorkspaceError(
      "The LinkedIn connection redirect is not configured for this site."
    );
  }
  return url.href;
}

// ../../packages/coworker-ui/src/actions.test.ts
test("Google redirect must match the provider, current site, callback path and returned state", () => {
  const state = "a".repeat(43);
  const base = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  base.searchParams.set("state", state);
  base.searchParams.set(
    "redirect_uri",
    "https://shuddho.example.org/oauth/google/callback"
  );
  assert.equal(
    googleAuthorizationURL(base.href, state, "https://shuddho.example.org"),
    base.href
  );
  for (const changed of [
    "https://attacker.test/?" + base.searchParams,
    base.href.replace("oauth2/v2/auth", "other"),
    base.href.replace("state=aaa", "state=bbb"),
    base.href.replace("shuddho.example.org", "attacker.test")
  ]) {
    assert.throws(
      () => googleAuthorizationURL(changed, state, "https://shuddho.example.org")
    );
  }
});
test("approval sends only the persisted preview hash to the owned API with the current token", async () => {
  const original = globalThis.fetch;
  const requests = [];
  globalThis.fetch = (async (url, init) => {
    requests.push({ url: String(url), init });
    return new Response(JSON.stringify({ state: "queued" }), {
      headers: { "Content-Type": "application/json" }
    });
  });
  try {
    const client = new CoworkerClient(
      "https://api.test",
      async () => "current-account-token"
    );
    const action = {
      id: "e01c54bf-c38a-4138-a2b0-649091891f10",
      preview_hash: "a".repeat(64),
      preview: { body: "Private text" }
    };
    await client.approveAction(action);
    assert.equal(
      requests[0].url,
      `https://api.test/api/v1/actions/${action.id}/approve`
    );
    assert.deepEqual(JSON.parse(requests[0].init.body), {
      preview_hash: action.preview_hash
    });
    assert.equal(
      new Headers(requests[0].init.headers).get("Authorization"),
      "Bearer current-account-token"
    );
    assert.equal(requests[0].init.redirect, "error");
    assert.equal(requests[0].init.credentials, "omit");
  } finally {
    globalThis.fetch = original;
  }
});
test("Microsoft redirect must match login host, tenant path, current site, callback path and returned state", () => {
  const state = "b".repeat(43);
  const valid = () => {
    const value = new URL(
      "https://login.microsoftonline.com/organizations/oauth2/v2.0/authorize"
    );
    value.searchParams.set("state", state);
    value.searchParams.set(
      "redirect_uri",
      "https://shuddho.example.org/oauth/microsoft/callback"
    );
    return value;
  };
  const base = valid();
  assert.equal(
    microsoftAuthorizationURL(base.href, state, "https://shuddho.example.org"),
    base.href
  );
  const badHost = valid();
  badHost.hostname = "attacker.test";
  const badPath = valid();
  badPath.pathname = "/organizations/oauth2/v2.0/token";
  const badState = valid();
  badState.searchParams.set("state", "c".repeat(43));
  const badRedirectOrigin = valid();
  badRedirectOrigin.searchParams.set(
    "redirect_uri",
    "https://attacker.test/oauth/microsoft/callback"
  );
  const badRedirectPath = valid();
  badRedirectPath.searchParams.set(
    "redirect_uri",
    "https://shuddho.example.org/oauth/google/callback"
  );
  for (const changed of [
    badHost.href,
    badPath.href,
    badState.href,
    badRedirectOrigin.href,
    badRedirectPath.href
  ]) {
    assert.throws(
      () => microsoftAuthorizationURL(changed, state, "https://shuddho.example.org")
    );
  }
});
test("Microsoft connection client uses only fixed backend start and finish routes", async () => {
  const original = globalThis.fetch;
  const requests = [];
  globalThis.fetch = (async (url) => {
    requests.push(String(url));
    if (String(url).endsWith("/start")) {
      return new Response(
        JSON.stringify({
          authorization_url: "https://login.microsoftonline.com/organizations/oauth2/v2.0/authorize",
          state: "b".repeat(43)
        }),
        { headers: { "Content-Type": "application/json" } }
      );
    }
    return new Response(
      JSON.stringify({
        id: "11111111-1111-1111-1111-111111111111",
        provider: "microsoft",
        capability: "email",
        email: "user@example.test",
        active: true
      }),
      { headers: { "Content-Type": "application/json" } }
    );
  });
  try {
    const client = new CoworkerClient("https://api.test", async () => "token");
    await client.connectMicrosoft("email");
    await client.finishMicrosoft("code", "b".repeat(43));
    assert.deepEqual(requests, [
      "https://api.test/api/v1/connections/microsoft/start",
      "https://api.test/api/v1/connections/microsoft/finish"
    ]);
  } finally {
    globalThis.fetch = original;
  }
});
test("LinkedIn redirect must match provider, callback path and returned state", () => {
  const state = "c".repeat(43);
  const base = new URL("https://www.linkedin.com/oauth/v2/authorization");
  base.searchParams.set("response_type", "code");
  base.searchParams.set("client_id", "client");
  base.searchParams.set(
    "redirect_uri",
    "https://shuddho.example.org/oauth/linkedin/callback"
  );
  base.searchParams.set("state", state);
  base.searchParams.set("scope", "r_liteprofile w_member_social");
  assert.equal(
    linkedInAuthorizationURL(base.href, state, "https://shuddho.example.org"),
    base.href
  );
  const badHost = new URL(base.href);
  badHost.hostname = "attacker.example";
  const badPath = new URL(base.href);
  badPath.pathname = "/other";
  const badRedirect = new URL(base.href);
  badRedirect.searchParams.set(
    "redirect_uri",
    "https://shuddho.example.org/oauth/linkedin/other"
  );
  const badState = new URL(base.href);
  badState.searchParams.set("state", "d".repeat(43));
  for (const changed of [
    badHost.href,
    badPath.href,
    badRedirect.href,
    badState.href
  ]) {
    assert.throws(
      () => linkedInAuthorizationURL(changed, state, "https://shuddho.example.org"),
      /LinkedIn connection redirect/
    );
  }
});
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vcGFja2FnZXMvY293b3JrZXItdWkvc3JjL2FjdGlvbnMudGVzdC50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy9odHRwL3NyYy9mZXRjaFdpdGhUaW1lb3V0LnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLWNsaWVudC9zcmMvdHJhbnNwb3J0LnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLWNsaWVudC9zcmMvZW5kcG9pbnRzL3dvcmtzcGFjZS50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy9jb3dvcmtlci1jbGllbnQvc3JjL2VuZHBvaW50cy9jb252ZXJzYXRpb24tcmVwbHktc3RyZWFtLnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLWNsaWVudC9zcmMvdmFsaWRhdGlvbi50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy9jb3dvcmtlci1jbGllbnQvc3JjL2VuZHBvaW50cy9jb252ZXJzYXRpb25zLnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLWNsaWVudC9zcmMvZW5kcG9pbnRzL3Byb2plY3RzLnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLWNsaWVudC9zcmMvZW5kcG9pbnRzL2ZseS50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy9jb3dvcmtlci1jbGllbnQvc3JjL2VuZHBvaW50cy9naXRodWIudHMiLCAiLi4vLi4vLi4vcGFja2FnZXMvY293b3JrZXItY2xpZW50L3NyYy9lbmRwb2ludHMvY29ubmVjdGlvbnMudHMiLCAiLi4vLi4vLi4vcGFja2FnZXMvY293b3JrZXItY2xpZW50L3NyYy9lbmRwb2ludHMvYnJvd3Nlci50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy9jb3dvcmtlci1jbGllbnQvc3JjL2VuZHBvaW50cy9zYW5kYm94LnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLWNsaWVudC9zcmMvZW5kcG9pbnRzL2FjdGlvbnMudHMiLCAiLi4vLi4vLi4vcGFja2FnZXMvY293b3JrZXItY2xpZW50L3NyYy9lbmRwb2ludHMvdHJhbnNhY3Rpb25zLnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLWNsaWVudC9zcmMvZW5kcG9pbnRzL25lZ290aWF0aW9ucy50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy9jb3dvcmtlci1jbGllbnQvc3JjL2VuZHBvaW50cy9nb2Fscy50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy9jb3dvcmtlci1jbGllbnQvc3JjL2VuZHBvaW50cy9hdXRvbWF0aW9ucy50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy9jb3dvcmtlci1jbGllbnQvc3JjL2VuZHBvaW50cy9ub3RpZmljYXRpb25zLnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLWNsaWVudC9zcmMvZW5kcG9pbnRzL21lbW9yeS50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy9jb3dvcmtlci1jbGllbnQvc3JjL2VuZHBvaW50cy9hZ2VudHMudHMiLCAiLi4vLi4vLi4vcGFja2FnZXMvY293b3JrZXItY2xpZW50L3NyYy9lbmRwb2ludHMvZG9jdW1lbnRzLnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLWNsaWVudC9zcmMvZW5kcG9pbnRzL3Rhc2tzLnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLWNsaWVudC9zcmMvY2xpZW50LnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLXVpL3NyYy9nb29nbGVDYWxsYmFjay50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy9jb3dvcmtlci11aS9zcmMvbWljcm9zb2Z0Q2FsbGJhY2sudHMiLCAiLi4vLi4vLi4vcGFja2FnZXMvY293b3JrZXItdWkvc3JjL2xpbmtlZGluQ2FsbGJhY2sudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImltcG9ydCB0ZXN0IGZyb20gXCJub2RlOnRlc3RcIjtcbmltcG9ydCBhc3NlcnQgZnJvbSBcIm5vZGU6YXNzZXJ0L3N0cmljdFwiO1xuaW1wb3J0IHsgQ293b3JrZXJDbGllbnQsIHR5cGUgRXh0ZXJuYWxBY3Rpb24gfSBmcm9tIFwiQHJ1a2gvY293b3JrZXItY2xpZW50XCI7XG5pbXBvcnQgeyBnb29nbGVBdXRob3JpemF0aW9uVVJMIH0gZnJvbSBcIi4vZ29vZ2xlQ2FsbGJhY2tcIjtcbmltcG9ydCB7IG1pY3Jvc29mdEF1dGhvcml6YXRpb25VUkwgfSBmcm9tIFwiLi9taWNyb3NvZnRDYWxsYmFja1wiO1xuaW1wb3J0IHsgbGlua2VkSW5BdXRob3JpemF0aW9uVVJMIH0gZnJvbSBcIi4vbGlua2VkaW5DYWxsYmFja1wiO1xuXG50ZXN0KFwiR29vZ2xlIHJlZGlyZWN0IG11c3QgbWF0Y2ggdGhlIHByb3ZpZGVyLCBjdXJyZW50IHNpdGUsIGNhbGxiYWNrIHBhdGggYW5kIHJldHVybmVkIHN0YXRlXCIsICgpID0+IHtcbiAgY29uc3Qgc3RhdGUgPSBcImFcIi5yZXBlYXQoNDMpO1xuICBjb25zdCBiYXNlID0gbmV3IFVSTChcImh0dHBzOi8vYWNjb3VudHMuZ29vZ2xlLmNvbS9vL29hdXRoMi92Mi9hdXRoXCIpO1xuICBiYXNlLnNlYXJjaFBhcmFtcy5zZXQoXCJzdGF0ZVwiLCBzdGF0ZSk7XG4gIGJhc2Uuc2VhcmNoUGFyYW1zLnNldChcbiAgICBcInJlZGlyZWN0X3VyaVwiLFxuICAgIFwiaHR0cHM6Ly9zaHVkZGhvLmV4YW1wbGUub3JnL29hdXRoL2dvb2dsZS9jYWxsYmFja1wiLFxuICApO1xuICBhc3NlcnQuZXF1YWwoXG4gICAgZ29vZ2xlQXV0aG9yaXphdGlvblVSTChiYXNlLmhyZWYsIHN0YXRlLCBcImh0dHBzOi8vc2h1ZGRoby5leGFtcGxlLm9yZ1wiKSxcbiAgICBiYXNlLmhyZWYsXG4gICk7XG4gIGZvciAoY29uc3QgY2hhbmdlZCBvZiBbXG4gICAgXCJodHRwczovL2F0dGFja2VyLnRlc3QvP1wiICsgYmFzZS5zZWFyY2hQYXJhbXMsXG4gICAgYmFzZS5ocmVmLnJlcGxhY2UoXCJvYXV0aDIvdjIvYXV0aFwiLCBcIm90aGVyXCIpLFxuICAgIGJhc2UuaHJlZi5yZXBsYWNlKFwic3RhdGU9YWFhXCIsIFwic3RhdGU9YmJiXCIpLFxuICAgIGJhc2UuaHJlZi5yZXBsYWNlKFwic2h1ZGRoby5leGFtcGxlLm9yZ1wiLCBcImF0dGFja2VyLnRlc3RcIiksXG4gIF0pIHtcbiAgICBhc3NlcnQudGhyb3dzKCgpID0+XG4gICAgICBnb29nbGVBdXRob3JpemF0aW9uVVJMKGNoYW5nZWQsIHN0YXRlLCBcImh0dHBzOi8vc2h1ZGRoby5leGFtcGxlLm9yZ1wiKSxcbiAgICApO1xuICB9XG59KTtcblxudGVzdChcImFwcHJvdmFsIHNlbmRzIG9ubHkgdGhlIHBlcnNpc3RlZCBwcmV2aWV3IGhhc2ggdG8gdGhlIG93bmVkIEFQSSB3aXRoIHRoZSBjdXJyZW50IHRva2VuXCIsIGFzeW5jICgpID0+IHtcbiAgY29uc3Qgb3JpZ2luYWwgPSBnbG9iYWxUaGlzLmZldGNoO1xuICBjb25zdCByZXF1ZXN0czogeyB1cmw6IHN0cmluZzsgaW5pdDogUmVxdWVzdEluaXQgfVtdID0gW107XG4gIGdsb2JhbFRoaXMuZmV0Y2ggPSAoYXN5bmMgKHVybCwgaW5pdCkgPT4ge1xuICAgIHJlcXVlc3RzLnB1c2goeyB1cmw6IFN0cmluZyh1cmwpLCBpbml0OiBpbml0ISB9KTtcbiAgICByZXR1cm4gbmV3IFJlc3BvbnNlKEpTT04uc3RyaW5naWZ5KHsgc3RhdGU6IFwicXVldWVkXCIgfSksIHtcbiAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICB9KTtcbiAgfSkgYXMgdHlwZW9mIGZldGNoO1xuICB0cnkge1xuICAgIGNvbnN0IGNsaWVudCA9IG5ldyBDb3dvcmtlckNsaWVudChcbiAgICAgIFwiaHR0cHM6Ly9hcGkudGVzdFwiLFxuICAgICAgYXN5bmMgKCkgPT4gXCJjdXJyZW50LWFjY291bnQtdG9rZW5cIixcbiAgICApO1xuICAgIGNvbnN0IGFjdGlvbiA9IHtcbiAgICAgIGlkOiBcImUwMWM1NGJmLWMzOGEtNDEzOC1hMmIwLTY0OTA5MTg5MWYxMFwiLFxuICAgICAgcHJldmlld19oYXNoOiBcImFcIi5yZXBlYXQoNjQpLFxuICAgICAgcHJldmlldzogeyBib2R5OiBcIlByaXZhdGUgdGV4dFwiIH0sXG4gICAgfSBhcyB1bmtub3duIGFzIEV4dGVybmFsQWN0aW9uO1xuICAgIGF3YWl0IGNsaWVudC5hcHByb3ZlQWN0aW9uKGFjdGlvbik7XG4gICAgYXNzZXJ0LmVxdWFsKFxuICAgICAgcmVxdWVzdHNbMF0udXJsLFxuICAgICAgYGh0dHBzOi8vYXBpLnRlc3QvYXBpL3YxL2FjdGlvbnMvJHthY3Rpb24uaWR9L2FwcHJvdmVgLFxuICAgICk7XG4gICAgYXNzZXJ0LmRlZXBFcXVhbChKU09OLnBhcnNlKHJlcXVlc3RzWzBdLmluaXQuYm9keSBhcyBzdHJpbmcpLCB7XG4gICAgICBwcmV2aWV3X2hhc2g6IGFjdGlvbi5wcmV2aWV3X2hhc2gsXG4gICAgfSk7XG4gICAgYXNzZXJ0LmVxdWFsKFxuICAgICAgbmV3IEhlYWRlcnMocmVxdWVzdHNbMF0uaW5pdC5oZWFkZXJzKS5nZXQoXCJBdXRob3JpemF0aW9uXCIpLFxuICAgICAgXCJCZWFyZXIgY3VycmVudC1hY2NvdW50LXRva2VuXCIsXG4gICAgKTtcbiAgICBhc3NlcnQuZXF1YWwocmVxdWVzdHNbMF0uaW5pdC5yZWRpcmVjdCwgXCJlcnJvclwiKTtcbiAgICBhc3NlcnQuZXF1YWwocmVxdWVzdHNbMF0uaW5pdC5jcmVkZW50aWFscywgXCJvbWl0XCIpO1xuICB9IGZpbmFsbHkge1xuICAgIGdsb2JhbFRoaXMuZmV0Y2ggPSBvcmlnaW5hbDtcbiAgfVxufSk7XG5cbnRlc3QoXCJNaWNyb3NvZnQgcmVkaXJlY3QgbXVzdCBtYXRjaCBsb2dpbiBob3N0LCB0ZW5hbnQgcGF0aCwgY3VycmVudCBzaXRlLCBjYWxsYmFjayBwYXRoIGFuZCByZXR1cm5lZCBzdGF0ZVwiLCAoKSA9PiB7XG4gIGNvbnN0IHN0YXRlID0gXCJiXCIucmVwZWF0KDQzKTtcbiAgY29uc3QgdmFsaWQgPSAoKSA9PiB7XG4gICAgY29uc3QgdmFsdWUgPSBuZXcgVVJMKFxuICAgICAgXCJodHRwczovL2xvZ2luLm1pY3Jvc29mdG9ubGluZS5jb20vb3JnYW5pemF0aW9ucy9vYXV0aDIvdjIuMC9hdXRob3JpemVcIixcbiAgICApO1xuICAgIHZhbHVlLnNlYXJjaFBhcmFtcy5zZXQoXCJzdGF0ZVwiLCBzdGF0ZSk7XG4gICAgdmFsdWUuc2VhcmNoUGFyYW1zLnNldChcbiAgICAgIFwicmVkaXJlY3RfdXJpXCIsXG4gICAgICBcImh0dHBzOi8vc2h1ZGRoby5leGFtcGxlLm9yZy9vYXV0aC9taWNyb3NvZnQvY2FsbGJhY2tcIixcbiAgICApO1xuICAgIHJldHVybiB2YWx1ZTtcbiAgfTtcbiAgY29uc3QgYmFzZSA9IHZhbGlkKCk7XG4gIGFzc2VydC5lcXVhbChcbiAgICBtaWNyb3NvZnRBdXRob3JpemF0aW9uVVJMKGJhc2UuaHJlZiwgc3RhdGUsIFwiaHR0cHM6Ly9zaHVkZGhvLmV4YW1wbGUub3JnXCIpLFxuICAgIGJhc2UuaHJlZixcbiAgKTtcblxuICBjb25zdCBiYWRIb3N0ID0gdmFsaWQoKTtcbiAgYmFkSG9zdC5ob3N0bmFtZSA9IFwiYXR0YWNrZXIudGVzdFwiO1xuICBjb25zdCBiYWRQYXRoID0gdmFsaWQoKTtcbiAgYmFkUGF0aC5wYXRobmFtZSA9IFwiL29yZ2FuaXphdGlvbnMvb2F1dGgyL3YyLjAvdG9rZW5cIjtcbiAgY29uc3QgYmFkU3RhdGUgPSB2YWxpZCgpO1xuICBiYWRTdGF0ZS5zZWFyY2hQYXJhbXMuc2V0KFwic3RhdGVcIiwgXCJjXCIucmVwZWF0KDQzKSk7XG4gIGNvbnN0IGJhZFJlZGlyZWN0T3JpZ2luID0gdmFsaWQoKTtcbiAgYmFkUmVkaXJlY3RPcmlnaW4uc2VhcmNoUGFyYW1zLnNldChcbiAgICBcInJlZGlyZWN0X3VyaVwiLFxuICAgIFwiaHR0cHM6Ly9hdHRhY2tlci50ZXN0L29hdXRoL21pY3Jvc29mdC9jYWxsYmFja1wiLFxuICApO1xuICBjb25zdCBiYWRSZWRpcmVjdFBhdGggPSB2YWxpZCgpO1xuICBiYWRSZWRpcmVjdFBhdGguc2VhcmNoUGFyYW1zLnNldChcbiAgICBcInJlZGlyZWN0X3VyaVwiLFxuICAgIFwiaHR0cHM6Ly9zaHVkZGhvLmV4YW1wbGUub3JnL29hdXRoL2dvb2dsZS9jYWxsYmFja1wiLFxuICApO1xuXG4gIGZvciAoY29uc3QgY2hhbmdlZCBvZiBbXG4gICAgYmFkSG9zdC5ocmVmLFxuICAgIGJhZFBhdGguaHJlZixcbiAgICBiYWRTdGF0ZS5ocmVmLFxuICAgIGJhZFJlZGlyZWN0T3JpZ2luLmhyZWYsXG4gICAgYmFkUmVkaXJlY3RQYXRoLmhyZWYsXG4gIF0pIHtcbiAgICBhc3NlcnQudGhyb3dzKCgpID0+XG4gICAgICBtaWNyb3NvZnRBdXRob3JpemF0aW9uVVJMKGNoYW5nZWQsIHN0YXRlLCBcImh0dHBzOi8vc2h1ZGRoby5leGFtcGxlLm9yZ1wiKSxcbiAgICApO1xuICB9XG59KTtcblxudGVzdChcIk1pY3Jvc29mdCBjb25uZWN0aW9uIGNsaWVudCB1c2VzIG9ubHkgZml4ZWQgYmFja2VuZCBzdGFydCBhbmQgZmluaXNoIHJvdXRlc1wiLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IG9yaWdpbmFsID0gZ2xvYmFsVGhpcy5mZXRjaDtcbiAgY29uc3QgcmVxdWVzdHM6IHN0cmluZ1tdID0gW107XG4gIGdsb2JhbFRoaXMuZmV0Y2ggPSAoYXN5bmMgKHVybCkgPT4ge1xuICAgIHJlcXVlc3RzLnB1c2goU3RyaW5nKHVybCkpO1xuICAgIGlmIChTdHJpbmcodXJsKS5lbmRzV2l0aChcIi9zdGFydFwiKSkge1xuICAgICAgcmV0dXJuIG5ldyBSZXNwb25zZShcbiAgICAgICAgSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgIGF1dGhvcml6YXRpb25fdXJsOlxuICAgICAgICAgICAgXCJodHRwczovL2xvZ2luLm1pY3Jvc29mdG9ubGluZS5jb20vb3JnYW5pemF0aW9ucy9vYXV0aDIvdjIuMC9hdXRob3JpemVcIixcbiAgICAgICAgICBzdGF0ZTogXCJiXCIucmVwZWF0KDQzKSxcbiAgICAgICAgfSksXG4gICAgICAgIHsgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9IH0sXG4gICAgICApO1xuICAgIH1cbiAgICByZXR1cm4gbmV3IFJlc3BvbnNlKFxuICAgICAgSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICBpZDogXCIxMTExMTExMS0xMTExLTExMTEtMTExMS0xMTExMTExMTExMTFcIixcbiAgICAgICAgcHJvdmlkZXI6IFwibWljcm9zb2Z0XCIsXG4gICAgICAgIGNhcGFiaWxpdHk6IFwiZW1haWxcIixcbiAgICAgICAgZW1haWw6IFwidXNlckBleGFtcGxlLnRlc3RcIixcbiAgICAgICAgYWN0aXZlOiB0cnVlLFxuICAgICAgfSksXG4gICAgICB7IGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSB9LFxuICAgICk7XG4gIH0pIGFzIHR5cGVvZiBmZXRjaDtcbiAgdHJ5IHtcbiAgICBjb25zdCBjbGllbnQgPSBuZXcgQ293b3JrZXJDbGllbnQoXCJodHRwczovL2FwaS50ZXN0XCIsIGFzeW5jICgpID0+IFwidG9rZW5cIik7XG4gICAgYXdhaXQgY2xpZW50LmNvbm5lY3RNaWNyb3NvZnQoXCJlbWFpbFwiKTtcbiAgICBhd2FpdCBjbGllbnQuZmluaXNoTWljcm9zb2Z0KFwiY29kZVwiLCBcImJcIi5yZXBlYXQoNDMpKTtcbiAgICBhc3NlcnQuZGVlcEVxdWFsKHJlcXVlc3RzLCBbXG4gICAgICBcImh0dHBzOi8vYXBpLnRlc3QvYXBpL3YxL2Nvbm5lY3Rpb25zL21pY3Jvc29mdC9zdGFydFwiLFxuICAgICAgXCJodHRwczovL2FwaS50ZXN0L2FwaS92MS9jb25uZWN0aW9ucy9taWNyb3NvZnQvZmluaXNoXCIsXG4gICAgXSk7XG4gIH0gZmluYWxseSB7XG4gICAgZ2xvYmFsVGhpcy5mZXRjaCA9IG9yaWdpbmFsO1xuICB9XG59KTtcblxudGVzdChcIkxpbmtlZEluIHJlZGlyZWN0IG11c3QgbWF0Y2ggcHJvdmlkZXIsIGNhbGxiYWNrIHBhdGggYW5kIHJldHVybmVkIHN0YXRlXCIsICgpID0+IHtcbiAgY29uc3Qgc3RhdGUgPSBcImNcIi5yZXBlYXQoNDMpO1xuICBjb25zdCBiYXNlID0gbmV3IFVSTChcImh0dHBzOi8vd3d3LmxpbmtlZGluLmNvbS9vYXV0aC92Mi9hdXRob3JpemF0aW9uXCIpO1xuICBiYXNlLnNlYXJjaFBhcmFtcy5zZXQoXCJyZXNwb25zZV90eXBlXCIsIFwiY29kZVwiKTtcbiAgYmFzZS5zZWFyY2hQYXJhbXMuc2V0KFwiY2xpZW50X2lkXCIsIFwiY2xpZW50XCIpO1xuICBiYXNlLnNlYXJjaFBhcmFtcy5zZXQoXG4gICAgXCJyZWRpcmVjdF91cmlcIixcbiAgICBcImh0dHBzOi8vc2h1ZGRoby5leGFtcGxlLm9yZy9vYXV0aC9saW5rZWRpbi9jYWxsYmFja1wiLFxuICApO1xuICBiYXNlLnNlYXJjaFBhcmFtcy5zZXQoXCJzdGF0ZVwiLCBzdGF0ZSk7XG4gIGJhc2Uuc2VhcmNoUGFyYW1zLnNldChcInNjb3BlXCIsIFwicl9saXRlcHJvZmlsZSB3X21lbWJlcl9zb2NpYWxcIik7XG4gIGFzc2VydC5lcXVhbChcbiAgICBsaW5rZWRJbkF1dGhvcml6YXRpb25VUkwoYmFzZS5ocmVmLCBzdGF0ZSwgXCJodHRwczovL3NodWRkaG8uZXhhbXBsZS5vcmdcIiksXG4gICAgYmFzZS5ocmVmLFxuICApO1xuICBjb25zdCBiYWRIb3N0ID0gbmV3IFVSTChiYXNlLmhyZWYpO1xuICBiYWRIb3N0Lmhvc3RuYW1lID0gXCJhdHRhY2tlci5leGFtcGxlXCI7XG4gIGNvbnN0IGJhZFBhdGggPSBuZXcgVVJMKGJhc2UuaHJlZik7XG4gIGJhZFBhdGgucGF0aG5hbWUgPSBcIi9vdGhlclwiO1xuICBjb25zdCBiYWRSZWRpcmVjdCA9IG5ldyBVUkwoYmFzZS5ocmVmKTtcbiAgYmFkUmVkaXJlY3Quc2VhcmNoUGFyYW1zLnNldChcbiAgICBcInJlZGlyZWN0X3VyaVwiLFxuICAgIFwiaHR0cHM6Ly9zaHVkZGhvLmV4YW1wbGUub3JnL29hdXRoL2xpbmtlZGluL290aGVyXCIsXG4gICk7XG4gIGNvbnN0IGJhZFN0YXRlID0gbmV3IFVSTChiYXNlLmhyZWYpO1xuICBiYWRTdGF0ZS5zZWFyY2hQYXJhbXMuc2V0KFwic3RhdGVcIiwgXCJkXCIucmVwZWF0KDQzKSk7XG4gIGZvciAoY29uc3QgY2hhbmdlZCBvZiBbXG4gICAgYmFkSG9zdC5ocmVmLFxuICAgIGJhZFBhdGguaHJlZixcbiAgICBiYWRSZWRpcmVjdC5ocmVmLFxuICAgIGJhZFN0YXRlLmhyZWYsXG4gIF0pIHtcbiAgICBhc3NlcnQudGhyb3dzKFxuICAgICAgKCkgPT5cbiAgICAgICAgbGlua2VkSW5BdXRob3JpemF0aW9uVVJMKGNoYW5nZWQsIHN0YXRlLCBcImh0dHBzOi8vc2h1ZGRoby5leGFtcGxlLm9yZ1wiKSxcbiAgICAgIC9MaW5rZWRJbiBjb25uZWN0aW9uIHJlZGlyZWN0LyxcbiAgICApO1xuICB9XG59KTtcbiIsICJleHBvcnQgY29uc3QgREVGQVVMVF9SRVFVRVNUX1RJTUVPVVRfTVMgPSAxNTAwMDtcbmV4cG9ydCBjb25zdCBIRUFMVEhfUkVRVUVTVF9USU1FT1VUX01TID0gMjAwMDA7XG5leHBvcnQgY29uc3QgR1JBTU1BUl9DSEVDS19USU1FT1VUX01TID0gMzAwMDA7XG5leHBvcnQgY29uc3QgQUlfUkVWSUVXX1RJTUVPVVRfTVMgPSA2MDAwMDtcblxuZXhwb3J0IGNsYXNzIEZldGNoVGltZW91dEVycm9yIGV4dGVuZHMgRXJyb3Ige1xuICByZWFkb25seSBmcmllbmRseSA9IHRydWU7XG4gIHJlYWRvbmx5IHRpbWVvdXRNczogbnVtYmVyO1xuXG4gIGNvbnN0cnVjdG9yKHRpbWVvdXRNczogbnVtYmVyKSB7XG4gICAgc3VwZXIoXCJSZXF1ZXN0IHRpbWVkIG91dC4gUGxlYXNlIHRyeSBhZ2FpbiBvciBjaGVjayBiYWNrZW5kIGRlcGxveW1lbnQuXCIpO1xuICAgIHRoaXMubmFtZSA9IFwiRmV0Y2hUaW1lb3V0RXJyb3JcIjtcbiAgICB0aGlzLnRpbWVvdXRNcyA9IHRpbWVvdXRNcztcbiAgfVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZmV0Y2hXaXRoVGltZW91dChcbiAgdXJsOiBzdHJpbmcsXG4gIG9wdGlvbnM6IFJlcXVlc3RJbml0ID0ge30sXG4gIHRpbWVvdXRNcyA9IERFRkFVTFRfUkVRVUVTVF9USU1FT1VUX01TLFxuKTogUHJvbWlzZTxSZXNwb25zZT4ge1xuICByZXR1cm4gY29uc3VtZVJlc3BvbnNlV2l0aFRpbWVvdXQoXG4gICAgdXJsLFxuICAgIG9wdGlvbnMsXG4gICAgdGltZW91dE1zLFxuICAgIGFzeW5jIChyZXNwb25zZSkgPT4ge1xuICAgICAgLy8gQnVmZmVyZWQgY2FsbGVycyBuZWVkIHRoZSBkZWFkbGluZSB0byBjb3ZlciB0aGUgd2hvbGUgYm9keSBhbmQgc3RpbGxcbiAgICAgIC8vIGV4cGVjdCB0aGUgb3JpZ2luYWwgcmVzcG9uc2UgdG8gYmUgYXZhaWxhYmxlIGZvciB0aGVpciBvd24gZGVjb2RpbmcuXG4gICAgICBhd2FpdCByZXNwb25zZS5jbG9uZSgpLmFycmF5QnVmZmVyKCk7XG4gICAgICByZXR1cm4gcmVzcG9uc2U7XG4gICAgfSxcbiAgKTtcbn1cblxuLyoqIEtlZXBzIHRoZSBkZWFkbGluZSBhY3RpdmUgd2hpbGUgYSBjYWxsZXIgY29uc3VtZXMgdGhlIHJlc3BvbnNlLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGNvbnN1bWVSZXNwb25zZVdpdGhUaW1lb3V0PFQ+KFxuICB1cmw6IHN0cmluZyxcbiAgb3B0aW9uczogUmVxdWVzdEluaXQsXG4gIHRpbWVvdXRNczogbnVtYmVyLFxuICBjb25zdW1lOiAocmVzcG9uc2U6IFJlc3BvbnNlLCBzaWduYWw6IEFib3J0U2lnbmFsKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHRpbWVvdXRDb250cm9sbGVyID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB0aW1lb3V0SWQgPSBnbG9iYWxUaGlzLnNldFRpbWVvdXQoXG4gICAgKCkgPT4gdGltZW91dENvbnRyb2xsZXIuYWJvcnQoKSxcbiAgICB0aW1lb3V0TXMsXG4gICk7XG4gIGNvbnN0IHVwc3RyZWFtU2lnbmFsID0gb3B0aW9ucy5zaWduYWw7XG5cbiAgaWYgKHVwc3RyZWFtU2lnbmFsPy5hYm9ydGVkKSB7XG4gICAgZ2xvYmFsVGhpcy5jbGVhclRpbWVvdXQodGltZW91dElkKTtcbiAgICB0aHJvdyBuZXcgRE9NRXhjZXB0aW9uKFwiVGhlIG9wZXJhdGlvbiB3YXMgYWJvcnRlZC5cIiwgXCJBYm9ydEVycm9yXCIpO1xuICB9XG5cbiAgY29uc3QgYWJvcnRGcm9tVXBzdHJlYW0gPSAoKSA9PiB0aW1lb3V0Q29udHJvbGxlci5hYm9ydCgpO1xuICB1cHN0cmVhbVNpZ25hbD8uYWRkRXZlbnRMaXN0ZW5lcihcImFib3J0XCIsIGFib3J0RnJvbVVwc3RyZWFtLCB7IG9uY2U6IHRydWUgfSk7XG5cbiAgdHJ5IHtcbiAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGZldGNoKHVybCwge1xuICAgICAgLi4ub3B0aW9ucyxcbiAgICAgIHNpZ25hbDogdGltZW91dENvbnRyb2xsZXIuc2lnbmFsLFxuICAgIH0pO1xuICAgIHJldHVybiBhd2FpdCBjb25zdW1lKHJlc3BvbnNlLCB0aW1lb3V0Q29udHJvbGxlci5zaWduYWwpO1xuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGlmICh0aW1lb3V0Q29udHJvbGxlci5zaWduYWwuYWJvcnRlZCAmJiAhdXBzdHJlYW1TaWduYWw/LmFib3J0ZWQpIHtcbiAgICAgIHRocm93IG5ldyBGZXRjaFRpbWVvdXRFcnJvcih0aW1lb3V0TXMpO1xuICAgIH1cbiAgICB0aHJvdyBlcnJvcjtcbiAgfSBmaW5hbGx5IHtcbiAgICBnbG9iYWxUaGlzLmNsZWFyVGltZW91dCh0aW1lb3V0SWQpO1xuICAgIHVwc3RyZWFtU2lnbmFsPy5yZW1vdmVFdmVudExpc3RlbmVyKFwiYWJvcnRcIiwgYWJvcnRGcm9tVXBzdHJlYW0pO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgY29uc3VtZVJlc3BvbnNlV2l0aFRpbWVvdXQsIGZldGNoV2l0aFRpbWVvdXQgfSBmcm9tIFwiQHJ1a2gvaHR0cFwiO1xuXG5leHBvcnQgY29uc3QgdHJhbnNwb3J0S2V5ID0gU3ltYm9sKFwiQ293b3JrZXIgQVBJIHRyYW5zcG9ydFwiKTtcbmV4cG9ydCB0eXBlIEVuZHBvaW50Q29udGV4dCA9IHsgcmVhZG9ubHkgW3RyYW5zcG9ydEtleV06IFdvcmtzcGFjZVRyYW5zcG9ydCB9O1xuXG5leHBvcnQgY2xhc3MgV29ya3NwYWNlRXJyb3IgZXh0ZW5kcyBFcnJvciB7XG4gIGNvbnN0cnVjdG9yKFxuICAgIG1lc3NhZ2U6IHN0cmluZyxcbiAgICByZWFkb25seSBzdGF0dXMgPSAwLFxuICAgIHJlYWRvbmx5IGNvZGU/OiBzdHJpbmcsXG4gICkge1xuICAgIHN1cGVyKG1lc3NhZ2UpO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0cnVzdGVkQmFzZShiYXNlOiBzdHJpbmcpOiBzdHJpbmcge1xuICBpZiAoYmFzZSA9PT0gXCJcIiB8fCBiYXNlID09PSBcIi9iYWNrZW5kXCIpIHJldHVybiBiYXNlO1xuICBjb25zdCB2YWx1ZSA9IG5ldyBVUkwoYmFzZSk7XG4gIGlmIChcbiAgICAodmFsdWUucHJvdG9jb2wgIT09IFwiaHR0cHM6XCIgJiZcbiAgICAgICEoXG4gICAgICAgIHZhbHVlLnByb3RvY29sID09PSBcImh0dHA6XCIgJiZcbiAgICAgICAgW1wibG9jYWxob3N0XCIsIFwiMTI3LjAuMC4xXCIsIFwiWzo6MV1cIl0uaW5jbHVkZXModmFsdWUuaG9zdG5hbWUpXG4gICAgICApKSB8fFxuICAgIHZhbHVlLnVzZXJuYW1lIHx8XG4gICAgdmFsdWUucGFzc3dvcmQgfHxcbiAgICB2YWx1ZS5zZWFyY2ggfHxcbiAgICB2YWx1ZS5oYXNoXG4gICkge1xuICAgIHRocm93IG5ldyBFcnJvcihcIldvcmtzcGFjZSBBUEkgbXVzdCB1c2UgYSBjb25maWd1cmVkIEhUVFBTIG9yaWdpbi5cIik7XG4gIH1cbiAgcmV0dXJuIHZhbHVlLmhyZWYucmVwbGFjZSgvXFwvJC8sIFwiXCIpO1xufVxuXG5leHBvcnQgY2xhc3MgV29ya3NwYWNlVHJhbnNwb3J0IHtcbiAgcHJpdmF0ZSByZWFkb25seSBiYXNlOiBzdHJpbmc7XG5cbiAgY29uc3RydWN0b3IoXG4gICAgYmFzZTogc3RyaW5nLFxuICAgIHByaXZhdGUgcmVhZG9ubHkgZ2V0VG9rZW46ICgpID0+IFByb21pc2U8c3RyaW5nIHwgbnVsbD4sXG4gICkge1xuICAgIC8vIEJ1aWxkIGNvbmZpZ3VyYXRpb24gb25seS4gTmV2ZXIgdXNlIHRoZSB3cml0aW5nIGVkaXRvcidzIGxvY2FsU3RvcmFnZVxuICAgIC8vIEFQSSBvdmVycmlkZSBmb3IgYXV0aGVudGljYXRlZCB3b3Jrc3BhY2UgdHJhZmZpYy5cbiAgICB0aGlzLmJhc2UgPSB0cnVzdGVkQmFzZShiYXNlKTtcbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgaGVhZGVycyhleHRyYT86IEhlYWRlcnNJbml0KSB7XG4gICAgY29uc3QgdG9rZW4gPSBhd2FpdCB0aGlzLmdldFRva2VuKCk7XG4gICAgaWYgKCF0b2tlbilcbiAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcIlBsZWFzZSBzaWduIGluIGFnYWluIHRvIGNvbnRpbnVlLlwiLCA0MDEpO1xuICAgIGNvbnN0IGhlYWRlcnMgPSBuZXcgSGVhZGVycyhleHRyYSk7XG4gICAgaGVhZGVycy5zZXQoXCJBdXRob3JpemF0aW9uXCIsIFwiQmVhcmVyIFwiICsgdG9rZW4pO1xuICAgIHJldHVybiBoZWFkZXJzO1xuICB9XG5cbiAgYXN5bmMgcmVxdWVzdChwYXRoOiBzdHJpbmcsIG9wdGlvbnM6IFJlcXVlc3RJbml0KSB7XG4gICAgaWYgKFxuICAgICAgIXBhdGguc3RhcnRzV2l0aChcIi9hcGkvdjEvXCIpIHx8XG4gICAgICBwYXRoLmluY2x1ZGVzKFwiLi5cIikgfHxcbiAgICAgIHBhdGguaW5jbHVkZXMoXCJcXFxcXCIpXG4gICAgKVxuICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFwiSW52YWxpZCB3b3Jrc3BhY2Ugcm91dGUuXCIpO1xuICAgIHJldHVybiB7XG4gICAgICB1cmw6IHRoaXMuYmFzZSArIHBhdGgsXG4gICAgICBvcHRpb25zOiB7XG4gICAgICAgIC4uLm9wdGlvbnMsXG4gICAgICAgIGhlYWRlcnM6IGF3YWl0IHRoaXMuaGVhZGVycyhvcHRpb25zLmhlYWRlcnMpLFxuICAgICAgICBjcmVkZW50aWFsczogXCJvbWl0XCIsXG4gICAgICAgIHJlZGlyZWN0OiBcImVycm9yXCIsXG4gICAgICAgIGNhY2hlOiBcIm5vLXN0b3JlXCIsXG4gICAgICB9IHNhdGlzZmllcyBSZXF1ZXN0SW5pdCxcbiAgICB9O1xuICB9XG5cbiAgYXN5bmMgcmVzcG9uc2UocGF0aDogc3RyaW5nLCBvcHRpb25zOiBSZXF1ZXN0SW5pdCA9IHt9LCB0aW1lb3V0ID0gMjAwMDApIHtcbiAgICBjb25zdCByZXF1ZXN0ID0gYXdhaXQgdGhpcy5yZXF1ZXN0KHBhdGgsIG9wdGlvbnMpO1xuICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2hXaXRoVGltZW91dChcbiAgICAgIHJlcXVlc3QudXJsLFxuICAgICAgcmVxdWVzdC5vcHRpb25zLFxuICAgICAgdGltZW91dCxcbiAgICApO1xuICAgIGF3YWl0IGFzc2VydFN1Y2Nlc3NmdWxSZXNwb25zZShyZXNwb25zZSk7XG4gICAgcmV0dXJuIHJlc3BvbnNlO1xuICB9XG5cbiAgYXN5bmMganNvbjxUPihwYXRoOiBzdHJpbmcsIG9wdGlvbnM6IFJlcXVlc3RJbml0ID0ge30pOiBQcm9taXNlPFQ+IHtcbiAgICByZXR1cm4gKGF3YWl0IHRoaXMucmVzcG9uc2UocGF0aCwgb3B0aW9ucykpLmpzb24oKSBhcyBQcm9taXNlPFQ+O1xuICB9XG5cbiAgYXN5bmMgc3RyZWFtPFQ+KFxuICAgIHBhdGg6IHN0cmluZyxcbiAgICBvcHRpb25zOiBSZXF1ZXN0SW5pdCxcbiAgICB0aW1lb3V0OiBudW1iZXIsXG4gICAgY29uc3VtZTogKHJlc3BvbnNlOiBSZXNwb25zZSwgc2lnbmFsOiBBYm9ydFNpZ25hbCkgPT4gUHJvbWlzZTxUPixcbiAgKTogUHJvbWlzZTxUPiB7XG4gICAgY29uc3QgcmVxdWVzdCA9IGF3YWl0IHRoaXMucmVxdWVzdChwYXRoLCBvcHRpb25zKTtcbiAgICByZXR1cm4gY29uc3VtZVJlc3BvbnNlV2l0aFRpbWVvdXQoXG4gICAgICByZXF1ZXN0LnVybCxcbiAgICAgIHJlcXVlc3Qub3B0aW9ucyxcbiAgICAgIHRpbWVvdXQsXG4gICAgICBhc3luYyAocmVzcG9uc2UsIHNpZ25hbCkgPT4ge1xuICAgICAgICBhd2FpdCBhc3NlcnRTdWNjZXNzZnVsUmVzcG9uc2UocmVzcG9uc2UsIHNpZ25hbCk7XG4gICAgICAgIHJldHVybiBjb25zdW1lKHJlc3BvbnNlLCBzaWduYWwpO1xuICAgICAgfSxcbiAgICApO1xuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGFzc2VydFN1Y2Nlc3NmdWxSZXNwb25zZShcbiAgcmVzcG9uc2U6IFJlc3BvbnNlLFxuICBzaWduYWw/OiBBYm9ydFNpZ25hbCxcbikge1xuICBpZiAocmVzcG9uc2Uub2spIHJldHVybjtcbiAgY29uc3QgYm9keSA9IGF3YWl0IHJlc3BvbnNlLmpzb24oKS5jYXRjaCgoKSA9PiBudWxsKTtcbiAgc2lnbmFsPy50aHJvd0lmQWJvcnRlZCgpO1xuICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgdHlwZW9mIGJvZHk/LmVycm9yPy5tZXNzYWdlID09PSBcInN0cmluZ1wiXG4gICAgICA/IGJvZHkuZXJyb3IubWVzc2FnZVxuICAgICAgOiBcIllvdXIgd29ya3NwYWNlIGNvdWxkIG5vdCBiZSByZWFjaGVkLiBQbGVhc2UgdHJ5IGFnYWluLlwiLFxuICAgIHJlc3BvbnNlLnN0YXR1cyxcbiAgICB0eXBlb2YgYm9keT8uZXJyb3I/LmNvZGUgPT09IFwic3RyaW5nXCIgPyBib2R5LmVycm9yLmNvZGUgOiB1bmRlZmluZWQsXG4gICk7XG59XG4iLCAiaW1wb3J0IHsgdHJhbnNwb3J0S2V5LCB0eXBlIEVuZHBvaW50Q29udGV4dCB9IGZyb20gXCIuLi90cmFuc3BvcnRcIjtcbmltcG9ydCB0eXBlIHsgV29ya1NraWxsLCBXb3Jrc3BhY2UgfSBmcm9tIFwiLi4vd29yay10eXBlc1wiO1xuaW1wb3J0IHR5cGUgeyBXb3Jrc3BhY2VNYW5pZmVzdCB9IGZyb20gXCIuLi9jb252ZXJzYXRpb24tdHlwZXNcIjtcblxuZXhwb3J0IGNvbnN0IHdvcmtzcGFjZUVuZHBvaW50cyA9IHtcbiAgcnVudGltZU1hbmlmZXN0KHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIGNhcGFiaWxpdGllczoge1xuICAgICAgICBjb252ZXJzYXRpb25fcmVwbGllcz86IGJvb2xlYW47XG4gICAgICAgIGdyb3VuZGVkX2NvbnZlcnNhdGlvbl9yZXBsaWVzPzogYm9vbGVhbjtcbiAgICAgICAgcHJvamVjdHM/OiBib29sZWFuO1xuICAgICAgICBmbHlfZ2l0aHViPzogYm9vbGVhbjtcbiAgICAgIH07XG4gICAgfT4oXCIvYXBpL3YxL3J1bnRpbWUtbWFuaWZlc3RcIiwgeyBzaWduYWwgfSk7XG4gIH0sXG5cbiAgd29ya3NwYWNlTWFuaWZlc3Qoc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248V29ya3NwYWNlTWFuaWZlc3Q+KFxuICAgICAgXCIvYXBpL3YxL3dvcmtzcGFjZS1tYW5pZmVzdFwiLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICApO1xuICB9LFxuXG4gIHNhdmVQcmVmZXJlbmNlcyh2YWx1ZToge1xuICAgIGxhbmd1YWdlOiBzdHJpbmc7XG4gICAgd3JpdGluZ19nb2FsOiBzdHJpbmc7XG4gICAgdG9uZV9nb2FsOiBzdHJpbmc7XG4gICAgcGVyc29uYWxfZGljdGlvbmFyeTogc3RyaW5nW107XG4gIH0pIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgbGFuZ3VhZ2U6IHN0cmluZztcbiAgICAgIHdyaXRpbmdfZ29hbDogc3RyaW5nO1xuICAgICAgdG9uZV9nb2FsOiBzdHJpbmc7XG4gICAgICBwZXJzb25hbF9kaWN0aW9uYXJ5OiBzdHJpbmdbXTtcbiAgICB9PihcIi9hcGkvdjEvcHJlZmVyZW5jZXNcIiwge1xuICAgICAgbWV0aG9kOiBcIlBVVFwiLFxuICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkodmFsdWUpLFxuICAgIH0pO1xuICB9LFxuXG4gIG1lKHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPFdvcmtzcGFjZT4oXCIvYXBpL3YxL21lXCIsIHsgc2lnbmFsIH0pO1xuICB9LFxuXG4gIHNraWxscyhzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICBza2lsbHM6IFdvcmtTa2lsbFtdO1xuICAgICAgdXBsb2FkX2Zvcm1hdHM/OiBzdHJpbmdbXTtcbiAgICB9PihcIi9hcGkvdjEvc2tpbGxzXCIsIHsgc2lnbmFsIH0pO1xuICB9LFxufSBzYXRpc2ZpZXMgVGhpc1R5cGU8RW5kcG9pbnRDb250ZXh0PjtcbiIsICJpbXBvcnQgeyBXb3Jrc3BhY2VFcnJvciB9IGZyb20gXCIuLi90cmFuc3BvcnRcIjtcbmltcG9ydCB0eXBlIHsgQXNzaXN0YW50UmVwbHkgfSBmcm9tIFwiLi4vY29udmVyc2F0aW9uLXR5cGVzXCI7XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiByZWFkQ29udmVyc2F0aW9uUmVwbHkoXG4gIHJlc3BvbnNlOiBSZXNwb25zZSxcbiAgb25VcGRhdGU6IChyZXBseTogQXNzaXN0YW50UmVwbHkpID0+IHZvaWQsXG4gIHNpZ25hbDogQWJvcnRTaWduYWwsXG4pOiBQcm9taXNlPEFzc2lzdGFudFJlcGx5PiB7XG4gIHNpZ25hbC50aHJvd0lmQWJvcnRlZCgpO1xuICBpZiAoXG4gICAgIXJlc3BvbnNlLmhlYWRlcnNcbiAgICAgIC5nZXQoXCJjb250ZW50LXR5cGVcIilcbiAgICAgID8udG9Mb3dlckNhc2UoKVxuICAgICAgLmluY2x1ZGVzKFwidGV4dC9ldmVudC1zdHJlYW1cIikgfHxcbiAgICAhcmVzcG9uc2UuYm9keVxuICApIHtcbiAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICBcIlRoZSBBSSByZXBseSBzdHJlYW0gaXMgdW5hdmFpbGFibGUuIENoZWNrIHRoZSByZXBseSBhZ2Fpbi5cIixcbiAgICApO1xuICB9XG4gIGNvbnN0IHJlYWRlciA9IHJlc3BvbnNlLmJvZHkuZ2V0UmVhZGVyKCk7XG4gIGNvbnN0IGRlY29kZXIgPSBuZXcgVGV4dERlY29kZXIoKTtcbiAgbGV0IGJ1ZmZlciA9IFwiXCI7XG4gIGxldCBjdXJyZW50OiBBc3Npc3RhbnRSZXBseSB8IG51bGwgPSBudWxsO1xuICBsZXQgZmluYWw6IEFzc2lzdGFudFJlcGx5IHwgbnVsbCA9IG51bGw7XG4gIGxldCByZXBseUJ5dGVzID0gMDtcblxuICBjb25zdCBwcm9jZXNzRnJhbWUgPSAoZnJhbWU6IHN0cmluZykgPT4ge1xuICAgIGxldCBldmVudCA9IFwibWVzc2FnZVwiO1xuICAgIGNvbnN0IGRhdGE6IHN0cmluZ1tdID0gW107XG4gICAgZm9yIChjb25zdCBsaW5lIG9mIGZyYW1lLnNwbGl0KFwiXFxuXCIpKSB7XG4gICAgICBpZiAobGluZS5zdGFydHNXaXRoKFwiOlwiKSkgY29udGludWU7XG4gICAgICBpZiAobGluZS5zdGFydHNXaXRoKFwiZXZlbnQ6XCIpKSBldmVudCA9IGxpbmUuc2xpY2UoNikudHJpbSgpO1xuICAgICAgZWxzZSBpZiAobGluZS5zdGFydHNXaXRoKFwiZGF0YTpcIikpXG4gICAgICAgIGRhdGEucHVzaChsaW5lLnNsaWNlKDUpLnJlcGxhY2UoL14gLywgXCJcIikpO1xuICAgIH1cbiAgICBpZiAoIWRhdGEubGVuZ3RoIHx8IGV2ZW50ID09PSBcImtlZXBhbGl2ZVwiKSByZXR1cm47XG4gICAgbGV0IHZhbHVlOiB1bmtub3duO1xuICAgIHRyeSB7XG4gICAgICB2YWx1ZSA9IEpTT04ucGFyc2UoZGF0YS5qb2luKFwiXFxuXCIpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcbiAgICAgICAgXCJUaGUgQUkgcmVwbHkgc3RyZWFtIGNvbnRhaW5lZCBhbiBpbnZhbGlkIGV2ZW50LlwiLFxuICAgICAgKTtcbiAgICB9XG5cbiAgICBpZiAoZXZlbnQgPT09IFwic25hcHNob3RcIiB8fCBldmVudCA9PT0gXCJmaW5hbFwiKSB7XG4gICAgICBpZiAoIXZhbHVlIHx8IHR5cGVvZiB2YWx1ZSAhPT0gXCJvYmplY3RcIilcbiAgICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFxuICAgICAgICAgIFwiVGhlIEFJIHJlcGx5IHN0cmVhbSBjb250YWluZWQgYW4gaW52YWxpZCByZXBseS5cIixcbiAgICAgICAgKTtcbiAgICAgIGNvbnN0IHJlcGx5ID0gdmFsdWUgYXMgQXNzaXN0YW50UmVwbHk7XG4gICAgICBpZiAoXG4gICAgICAgICFbXCJnZW5lcmF0aW5nXCIsIFwiY29tcGxldGVkXCIsIFwiZmFpbGVkXCIsIFwiaW50ZXJydXB0ZWRcIl0uaW5jbHVkZXMoXG4gICAgICAgICAgcmVwbHkuc3RhdGUsXG4gICAgICAgICkgfHxcbiAgICAgICAgdHlwZW9mIHJlcGx5LnRleHQgIT09IFwic3RyaW5nXCIgfHxcbiAgICAgICAgKHJlcGx5LmVycm9yICE9PSB1bmRlZmluZWQgJiZcbiAgICAgICAgICByZXBseS5lcnJvciAhPT0gbnVsbCAmJlxuICAgICAgICAgIHR5cGVvZiByZXBseS5lcnJvciAhPT0gXCJzdHJpbmdcIilcbiAgICAgICkge1xuICAgICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICAgICAgXCJUaGUgQUkgcmVwbHkgc3RyZWFtIGNvbnRhaW5lZCBhbiBpbnZhbGlkIHJlcGx5LlwiLFxuICAgICAgICApO1xuICAgICAgfVxuICAgICAgaWYgKFxuICAgICAgICByZXBseS5zb3VyY2VzICE9PSB1bmRlZmluZWQgJiZcbiAgICAgICAgKCFBcnJheS5pc0FycmF5KHJlcGx5LnNvdXJjZXMpIHx8XG4gICAgICAgICAgcmVwbHkuc291cmNlcy5sZW5ndGggPiA1IHx8XG4gICAgICAgICAgcmVwbHkuc291cmNlcy5zb21lKFxuICAgICAgICAgICAgKHNvdXJjZSkgPT5cbiAgICAgICAgICAgICAgIXNvdXJjZSB8fFxuICAgICAgICAgICAgICB0eXBlb2Ygc291cmNlICE9PSBcIm9iamVjdFwiIHx8XG4gICAgICAgICAgICAgICEvXnNyYy1bMS01XSQvLnRlc3Qoc291cmNlLnNvdXJjZV9pZCkgfHxcbiAgICAgICAgICAgICAgdHlwZW9mIHNvdXJjZS5sYWJlbCAhPT0gXCJzdHJpbmdcIiB8fFxuICAgICAgICAgICAgICBzb3VyY2UubGFiZWwubGVuZ3RoID4gMTYwIHx8XG4gICAgICAgICAgICAgICFbXCJkb2N1bWVudF92ZXJzaW9uXCIsIFwiYXJ0aWZhY3RcIl0uaW5jbHVkZXMoc291cmNlLnJlc291cmNlX3R5cGUpLFxuICAgICAgICAgICkgfHxcbiAgICAgICAgICBuZXcgU2V0KHJlcGx5LnNvdXJjZXMubWFwKChzb3VyY2UpID0+IHNvdXJjZS5zb3VyY2VfaWQpKS5zaXplICE9PVxuICAgICAgICAgICAgcmVwbHkuc291cmNlcy5sZW5ndGgpXG4gICAgICApXG4gICAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcbiAgICAgICAgICBcIlRoZSBBSSByZXBseSBjb250YWlucyBpbnZhbGlkIHNvdXJjZSByZWZlcmVuY2VzLlwiLFxuICAgICAgICApO1xuICAgICAgcmVwbHlCeXRlcyA9IG5ldyBUZXh0RW5jb2RlcigpLmVuY29kZShyZXBseS50ZXh0KS5sZW5ndGg7XG4gICAgICBpZiAocmVwbHlCeXRlcyA+IDE2MDAwKVxuICAgICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXCJUaGUgQUkgcmVwbHkgZXhjZWVkZWQgdGhlIGFsbG93ZWQgc2l6ZS5cIik7XG4gICAgICBpZiAoZXZlbnQgPT09IFwiZmluYWxcIiAmJiByZXBseS5zdGF0ZSA9PT0gXCJnZW5lcmF0aW5nXCIpIHtcbiAgICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFxuICAgICAgICAgIFwiVGhlIEFJIHJlcGx5IHN0cmVhbSBlbmRlZCBiZWZvcmUgY29tcGxldGlvbi5cIixcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICAgIGN1cnJlbnQgPSByZXBseTtcbiAgICAgIGlmIChldmVudCA9PT0gXCJmaW5hbFwiKSBmaW5hbCA9IHJlcGx5O1xuICAgICAgb25VcGRhdGUocmVwbHkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoZXZlbnQgPT09IFwiZGVsdGFcIikge1xuICAgICAgaWYgKFxuICAgICAgICAhdmFsdWUgfHxcbiAgICAgICAgdHlwZW9mIHZhbHVlICE9PSBcIm9iamVjdFwiIHx8XG4gICAgICAgIHR5cGVvZiAodmFsdWUgYXMgeyBkZWx0YT86IHVua25vd24gfSkuZGVsdGEgIT09IFwic3RyaW5nXCIgfHxcbiAgICAgICAgIWN1cnJlbnQgfHxcbiAgICAgICAgY3VycmVudC5zdGF0ZSAhPT0gXCJnZW5lcmF0aW5nXCJcbiAgICAgICkge1xuICAgICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICAgICAgXCJUaGUgQUkgcmVwbHkgc3RyZWFtIGNvbnRhaW5lZCBhbiB1bmV4cGVjdGVkIHRleHQgZGVsdGEuXCIsXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgICBjb25zdCBkZWx0YSA9ICh2YWx1ZSBhcyB7IGRlbHRhOiBzdHJpbmcgfSkuZGVsdGE7XG4gICAgICByZXBseUJ5dGVzICs9IG5ldyBUZXh0RW5jb2RlcigpLmVuY29kZShkZWx0YSkubGVuZ3RoO1xuICAgICAgaWYgKHJlcGx5Qnl0ZXMgPiAxNjAwMClcbiAgICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFwiVGhlIEFJIHJlcGx5IGV4Y2VlZGVkIHRoZSBhbGxvd2VkIHNpemUuXCIpO1xuICAgICAgY3VycmVudCA9IHsgLi4uY3VycmVudCwgdGV4dDogY3VycmVudC50ZXh0ICsgZGVsdGEgfTtcbiAgICAgIG9uVXBkYXRlKGN1cnJlbnQpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoZXZlbnQgPT09IFwiZXJyb3JcIikge1xuICAgICAgY29uc3QgbWVzc2FnZSA9XG4gICAgICAgIHZhbHVlICYmXG4gICAgICAgIHR5cGVvZiB2YWx1ZSA9PT0gXCJvYmplY3RcIiAmJlxuICAgICAgICB0eXBlb2YgKHZhbHVlIGFzIHsgZXJyb3I/OiB1bmtub3duIH0pLmVycm9yID09PSBcInN0cmluZ1wiXG4gICAgICAgICAgPyAodmFsdWUgYXMgeyBlcnJvcjogc3RyaW5nIH0pLmVycm9yXG4gICAgICAgICAgOiBcIlRoZSBBSSByZXBseSBjb3VsZCBub3QgYmUgY29tcGxldGVkLlwiO1xuICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKG1lc3NhZ2UpO1xuICAgIH1cbiAgfTtcblxuICB0cnkge1xuICAgIGZvciAoOzspIHtcbiAgICAgIGNvbnN0IHsgdmFsdWUsIGRvbmUgfSA9IGF3YWl0IHJlYWRlci5yZWFkKCk7XG4gICAgICBzaWduYWwudGhyb3dJZkFib3J0ZWQoKTtcbiAgICAgIGlmIChkb25lKSBicmVhaztcbiAgICAgIGJ1ZmZlciArPSBkZWNvZGVyLmRlY29kZSh2YWx1ZSwgeyBzdHJlYW06IHRydWUgfSk7XG4gICAgICBidWZmZXIgPSBidWZmZXIucmVwbGFjZSgvXFxyXFxuL2csIFwiXFxuXCIpO1xuICAgICAgbGV0IGJvdW5kYXJ5OiBudW1iZXI7XG4gICAgICB3aGlsZSAoKGJvdW5kYXJ5ID0gYnVmZmVyLmluZGV4T2YoXCJcXG5cXG5cIikpID49IDApIHtcbiAgICAgICAgc2lnbmFsLnRocm93SWZBYm9ydGVkKCk7XG4gICAgICAgIGNvbnN0IGZyYW1lID0gYnVmZmVyLnNsaWNlKDAsIGJvdW5kYXJ5KTtcbiAgICAgICAgaWYgKGZyYW1lLmxlbmd0aCA+IDY1NTM2KVxuICAgICAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcIlRoZSBBSSByZXBseSBzdHJlYW0gZXZlbnQgd2FzIHRvbyBsYXJnZS5cIik7XG4gICAgICAgIHByb2Nlc3NGcmFtZShmcmFtZSk7XG4gICAgICAgIGJ1ZmZlciA9IGJ1ZmZlci5zbGljZShib3VuZGFyeSArIDIpO1xuICAgICAgfVxuICAgICAgaWYgKGJ1ZmZlci5sZW5ndGggPiA2NTUzNilcbiAgICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFwiVGhlIEFJIHJlcGx5IHN0cmVhbSBldmVudCB3YXMgdG9vIGxhcmdlLlwiKTtcbiAgICB9XG4gICAgYnVmZmVyICs9IGRlY29kZXIuZGVjb2RlKCk7XG4gICAgaWYgKGJ1ZmZlci50cmltKCkpIHByb2Nlc3NGcmFtZShidWZmZXIpO1xuICAgIGlmICghY3VycmVudClcbiAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcIlRoZSBBSSByZXBseSBzdHJlYW0gZW5kZWQgd2l0aG91dCBhIHJlcGx5LlwiKTtcbiAgICByZXR1cm4gZmluYWwgPz8gY3VycmVudDtcbiAgfSBmaW5hbGx5IHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgcmVhZGVyLmNhbmNlbCgpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLyogVGhlIHN0cmVhbSBtYXkgYWxyZWFkeSBiZSBjbG9zZWQuICovXG4gICAgfVxuICAgIHJlYWRlci5yZWxlYXNlTG9jaygpO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgV29ya3NwYWNlRXJyb3IgfSBmcm9tIFwiLi90cmFuc3BvcnRcIjtcblxuZXhwb3J0IGZ1bmN0aW9uIHNvdXJjZUxpbmsodmFsdWU/OiBzdHJpbmcpOiBzdHJpbmcgfCB1bmRlZmluZWQge1xuICBpZiAoIXZhbHVlIHx8IHZhbHVlLmxlbmd0aCA+IDIwNDggfHwgL1tcXHNcXFxcXFx4MDAtXFx4MWZcXHg3Zl0vLnRlc3QodmFsdWUpKVxuICAgIHJldHVybjtcbiAgdHJ5IHtcbiAgICBpZiAoL1tcXHgwMC1cXHgxZlxceDdmXFxcXF0vLnRlc3QoZGVjb2RlVVJJQ29tcG9uZW50KHZhbHVlKSkpIHJldHVybjtcbiAgICBjb25zdCB1cmwgPSBuZXcgVVJMKHZhbHVlKTtcbiAgICBpZiAoXG4gICAgICAhW1wiaHR0cHM6XCIsIFwiaHR0cDpcIl0uaW5jbHVkZXModXJsLnByb3RvY29sKSB8fFxuICAgICAgdXJsLnVzZXJuYW1lIHx8XG4gICAgICB1cmwucGFzc3dvcmQgfHxcbiAgICAgIHVybC5wb3J0IHx8XG4gICAgICAhL14oPzpbYS16MC05XSg/OlthLXowLTktXXswLDYxfVthLXowLTldKT9cXC4pK1thLXpdW2EtejAtOS1dezEsNjJ9JC8udGVzdChcbiAgICAgICAgdXJsLmhvc3RuYW1lLFxuICAgICAgKSB8fFxuICAgICAgL1xcLihsb2NhbGhvc3R8bG9jYWx8aW50ZXJuYWx8bGFufGhvbWV8aW52YWxpZHx0ZXN0fG9uaW9uKSQvLnRlc3QoXG4gICAgICAgIHVybC5ob3N0bmFtZSxcbiAgICAgIClcbiAgICApXG4gICAgICByZXR1cm47XG4gICAgcmV0dXJuIHVybC5ocmVmO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm47XG4gIH1cbn1cblxuZXhwb3J0IGNvbnN0IGlkZW50aWZpZXIgPSAodmFsdWU6IHN0cmluZykgPT4ge1xuICBpZiAoIS9eW2EtZjAtOS1dezM2fSQvaS50ZXN0KHZhbHVlKSlcbiAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXCJUaGlzIHdvcmtzcGFjZSBpdGVtIGlzIGludmFsaWQuXCIpO1xuICByZXR1cm4gdmFsdWU7XG59O1xuXG5leHBvcnQgY29uc3QgZGlnZXN0SWRlbnRpZmllciA9ICh2YWx1ZTogc3RyaW5nKSA9PiB7XG4gIGlmICghL15bYS1mMC05XXs2NH0kLy50ZXN0KHZhbHVlKSlcbiAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXCJUaGlzIHN1Z2dlc3Rpb24gaXMgaW52YWxpZC5cIik7XG4gIHJldHVybiB2YWx1ZTtcbn07XG5cbmV4cG9ydCBjb25zdCBjb2RlUmV2aWV3UmVxdWVzdEtleSA9ICh2YWx1ZTogc3RyaW5nKSA9PiB7XG4gIGlmICghL15bQS1aYS16MC05Xy46LV17OCwxMTB9JC8udGVzdCh2YWx1ZSkpXG4gICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFwiVGhlIG1vZGVsIHJldmlldyByZXF1ZXN0IGtleSBpcyBpbnZhbGlkLlwiKTtcbiAgcmV0dXJuIHZhbHVlO1xufTtcbiIsICJpbXBvcnQgeyByZWFkQ29udmVyc2F0aW9uUmVwbHkgfSBmcm9tIFwiLi9jb252ZXJzYXRpb24tcmVwbHktc3RyZWFtXCI7XG5pbXBvcnQge1xuICB0cmFuc3BvcnRLZXksXG4gIFdvcmtzcGFjZUVycm9yLFxuICB0eXBlIEVuZHBvaW50Q29udGV4dCxcbn0gZnJvbSBcIi4uL3RyYW5zcG9ydFwiO1xuaW1wb3J0IHsgaWRlbnRpZmllciB9IGZyb20gXCIuLi92YWxpZGF0aW9uXCI7XG5pbXBvcnQgdHlwZSB7IE1lbW9yeVBpbiB9IGZyb20gXCIuLi9hZ2VudC10eXBlc1wiO1xuaW1wb3J0IHR5cGUge1xuICBDb252ZXJzYXRpb25SZWNvcmQsXG4gIEFzc2lzdGFudFJlcGx5LFxuICBUYXNrQnJpZWYsXG4gIFRhc2tCcmllZlByZXZpZXcsXG4gIENvbnZlcnNhdGlvbk1lc3NhZ2VSZWNvcmQsXG4gIENvbnZlcnNhdGlvbkFjdGl2aXR5UmVjb3JkLFxufSBmcm9tIFwiLi4vY29udmVyc2F0aW9uLXR5cGVzXCI7XG5cbnR5cGUgQ29udmVyc2F0aW9uQWN0aXZpdHlQYWdlID0ge1xuICBpdGVtczogQ29udmVyc2F0aW9uQWN0aXZpdHlSZWNvcmRbXTtcbiAgbWVzc2FnZV9zZXF1ZW5jZTogbnVtYmVyO1xuICBuZXh0X2N1cnNvcjogc3RyaW5nO1xuICBoYXNfbW9yZTogYm9vbGVhbjtcbn07XG5cbmV4cG9ydCBjb25zdCBjb252ZXJzYXRpb25zRW5kcG9pbnRzID0ge1xuICBhc3luYyByZXBseVRvQ29udmVyc2F0aW9uTWVzc2FnZVN0cmVhbShcbiAgICBpZDogc3RyaW5nLFxuICAgIG1lc3NhZ2VJZDogc3RyaW5nLFxuICAgIHNlcXVlbmNlOiBudW1iZXIsXG4gICAgb25VcGRhdGU6IChyZXBseTogQXNzaXN0YW50UmVwbHkpID0+IHZvaWQsXG4gICAgc2lnbmFsPzogQWJvcnRTaWduYWwsXG4gICAgcHJvamVjdElkPzogc3RyaW5nLFxuICApOiBQcm9taXNlPEFzc2lzdGFudFJlcGx5PiB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5zdHJlYW0oXG4gICAgICBgL2FwaS92MS9jb252ZXJzYXRpb25zLyR7aWRlbnRpZmllcihpZCl9L21lc3NhZ2VzLyR7aWRlbnRpZmllcihtZXNzYWdlSWQpfS9yZXBseS9zdHJlYW1gLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7XG4gICAgICAgICAgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsXG4gICAgICAgICAgQWNjZXB0OiBcInRleHQvZXZlbnQtc3RyZWFtXCIsXG4gICAgICAgIH0sXG4gICAgICAgIHNpZ25hbCxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgIGV4cGVjdGVkX3NlcXVlbmNlOiBzZXF1ZW5jZSxcbiAgICAgICAgICAuLi4ocHJvamVjdElkID8geyBwcm9qZWN0X2lkOiBpZGVudGlmaWVyKHByb2plY3RJZCkgfSA6IHt9KSxcbiAgICAgICAgfSksXG4gICAgICB9LFxuICAgICAgNzUwMDAsXG4gICAgICAocmVzcG9uc2UsIHN0cmVhbVNpZ25hbCkgPT5cbiAgICAgICAgcmVhZENvbnZlcnNhdGlvblJlcGx5KHJlc3BvbnNlLCBvblVwZGF0ZSwgc3RyZWFtU2lnbmFsKSxcbiAgICApO1xuICB9LFxuXG4gIGFzeW5jIHJlcGx5VG9Db252ZXJzYXRpb25NZXNzYWdlKFxuICAgIGlkOiBzdHJpbmcsXG4gICAgbWVzc2FnZUlkOiBzdHJpbmcsXG4gICAgc2VxdWVuY2U6IG51bWJlcixcbiAgICBzaWduYWw/OiBBYm9ydFNpZ25hbCxcbiAgICBwcm9qZWN0SWQ/OiBzdHJpbmcsXG4gICkge1xuICAgIHJldHVybiAoXG4gICAgICBhd2FpdCB0aGlzW3RyYW5zcG9ydEtleV0ucmVzcG9uc2UoXG4gICAgICAgIGAvYXBpL3YxL2NvbnZlcnNhdGlvbnMvJHtpZGVudGlmaWVyKGlkKX0vbWVzc2FnZXMvJHtpZGVudGlmaWVyKG1lc3NhZ2VJZCl9L3JlcGx5YCxcbiAgICAgICAge1xuICAgICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICAgIHNpZ25hbCxcbiAgICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgICAgICBleHBlY3RlZF9zZXF1ZW5jZTogc2VxdWVuY2UsXG4gICAgICAgICAgICAuLi4ocHJvamVjdElkID8geyBwcm9qZWN0X2lkOiBpZGVudGlmaWVyKHByb2plY3RJZCkgfSA6IHt9KSxcbiAgICAgICAgICB9KSxcbiAgICAgICAgfSxcbiAgICAgICAgNzUwMDAsXG4gICAgICApXG4gICAgKS5qc29uKCkgYXMgUHJvbWlzZTxBc3Npc3RhbnRSZXBseT47XG4gIH0sXG5cbiAgY29udmVyc2F0aW9ucyhzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7IGl0ZW1zOiBDb252ZXJzYXRpb25SZWNvcmRbXSB9PihcbiAgICAgIFwiL2FwaS92MS9jb252ZXJzYXRpb25zXCIsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gIH0sXG5cbiAgY29udmVyc2F0aW9uKGlkOiBzdHJpbmcsIHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPENvbnZlcnNhdGlvblJlY29yZD4oXG4gICAgICBgL2FwaS92MS9jb252ZXJzYXRpb25zLyR7aWRlbnRpZmllcihpZCl9YCxcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBjcmVhdGVDb252ZXJzYXRpb24odGl0bGU6IHN0cmluZywga2V5OiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248Q29udmVyc2F0aW9uUmVjb3JkPihcbiAgICAgIFwiL2FwaS92MS9jb252ZXJzYXRpb25zXCIsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsIFwiSWRlbXBvdGVuY3ktS2V5XCI6IGtleSB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IHRpdGxlIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIHJlbmFtZUNvbnZlcnNhdGlvbihpZDogc3RyaW5nLCB0aXRsZTogc3RyaW5nLCBleHBlY3RlZFVwZGF0ZWRBdDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPENvbnZlcnNhdGlvblJlY29yZD4oXG4gICAgICBgL2FwaS92MS9jb252ZXJzYXRpb25zLyR7aWRlbnRpZmllcihpZCl9YCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBBVENIXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyB0aXRsZSwgZXhwZWN0ZWRfdXBkYXRlZF9hdDogZXhwZWN0ZWRVcGRhdGVkQXQgfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgY29udmVyc2F0aW9uTWVzc2FnZXMoaWQ6IHN0cmluZywgc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgaXRlbXM6IENvbnZlcnNhdGlvbk1lc3NhZ2VSZWNvcmRbXTtcbiAgICAgIG5leHRfY3Vyc29yOiBudW1iZXI7XG4gICAgfT4oYC9hcGkvdjEvY29udmVyc2F0aW9ucy8ke2lkZW50aWZpZXIoaWQpfS9tZXNzYWdlc2AsIHsgc2lnbmFsIH0pO1xuICB9LFxuXG4gIGFzeW5jIGNvbnZlcnNhdGlvbkhpc3RvcnkoaWQ6IHN0cmluZywgc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICAvLyBFeGlzdGluZyBBUEkgaXMgY3Vyc29yLXBhZ2luYXRlZDsgbmV2ZXIgc2lsZW50bHkgaGlkZSByZWNlbnQgbWVzc2FnZXNcbiAgICAvLyBvbmNlIHRoZSBmaXJzdCBwYWdlIHJlYWNoZXMgNTAgaXRlbXMuXG4gICAgY29uc3QgaXRlbXM6IENvbnZlcnNhdGlvbk1lc3NhZ2VSZWNvcmRbXSA9IFtdO1xuICAgIGxldCBjdXJzb3IgPSAwO1xuICAgIGZvciAobGV0IHBhZ2UgPSAwOyBwYWdlIDwgMjA7IHBhZ2UgKz0gMSkge1xuICAgICAgY29uc3QgYmF0Y2ggPSBhd2FpdCB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICAgIGl0ZW1zOiBDb252ZXJzYXRpb25NZXNzYWdlUmVjb3JkW107XG4gICAgICAgIG5leHRfY3Vyc29yOiBudW1iZXI7XG4gICAgICB9PihcbiAgICAgICAgYC9hcGkvdjEvY29udmVyc2F0aW9ucy8ke2lkZW50aWZpZXIoaWQpfS9tZXNzYWdlcz9hZnRlcj0ke2N1cnNvcn0mbGltaXQ9MTAwYCxcbiAgICAgICAgeyBzaWduYWwgfSxcbiAgICAgICk7XG4gICAgICBpdGVtcy5wdXNoKC4uLmJhdGNoLml0ZW1zKTtcbiAgICAgIGlmIChiYXRjaC5pdGVtcy5sZW5ndGggPCAxMDApXG4gICAgICAgIHJldHVybiB7IGl0ZW1zLCBuZXh0X2N1cnNvcjogYmF0Y2gubmV4dF9jdXJzb3IgfTtcbiAgICAgIGlmIChiYXRjaC5uZXh0X2N1cnNvciA8PSBjdXJzb3IpXG4gICAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcIkNvbnZlcnNhdGlvbiBwYWdpbmF0aW9uIGRpZCBub3QgYWR2YW5jZS5cIik7XG4gICAgICBjdXJzb3IgPSBiYXRjaC5uZXh0X2N1cnNvcjtcbiAgICB9XG4gICAgcmV0dXJuIHsgaXRlbXMsIG5leHRfY3Vyc29yOiBjdXJzb3IgfTtcbiAgfSxcblxuICBhcHBlbmRDb252ZXJzYXRpb25NZXNzYWdlKFxuICAgIGlkOiBzdHJpbmcsXG4gICAgdGV4dDogc3RyaW5nLFxuICAgIGtleTogc3RyaW5nLFxuICAgIHNlbGVjdGVkUmVzb3VyY2VJZHM6IHN0cmluZ1tdID0gW10sXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxDb252ZXJzYXRpb25NZXNzYWdlUmVjb3JkPihcbiAgICAgIGAvYXBpL3YxL2NvbnZlcnNhdGlvbnMvJHtpZGVudGlmaWVyKGlkKX0vbWVzc2FnZXNgLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHtcbiAgICAgICAgICB0ZXh0LFxuICAgICAgICAgIGNsaWVudF9yZXF1ZXN0X2tleToga2V5LFxuICAgICAgICAgIHNlbGVjdGVkX3Jlc291cmNlX2lkczogc2VsZWN0ZWRSZXNvdXJjZUlkcyxcbiAgICAgICAgfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgcHJvcG9zZUNvbnZlcnNhdGlvblRhc2tCcmllZihcbiAgICBpZDogc3RyaW5nLFxuICAgIG1lc3NhZ2VJZDogc3RyaW5nLFxuICAgIHNlcXVlbmNlOiBudW1iZXIsXG4gICAgcHJvamVjdElkPzogc3RyaW5nIHwgbnVsbCxcbiAgKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPFRhc2tCcmllZlByZXZpZXc+KFxuICAgICAgXCIvYXBpL3YxL2NvbnZlcnNhdGlvbnMvXCIgK1xuICAgICAgICBpZGVudGlmaWVyKGlkKSArXG4gICAgICAgIFwiL21lc3NhZ2VzL1wiICtcbiAgICAgICAgaWRlbnRpZmllcihtZXNzYWdlSWQpICtcbiAgICAgICAgXCIvdGFzay1icmllZi9wcm9wb3NlXCIsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgIGV4cGVjdGVkX3NlcXVlbmNlOiBzZXF1ZW5jZSxcbiAgICAgICAgICAuLi4ocHJvamVjdElkID8geyBwcm9qZWN0X2lkOiBpZGVudGlmaWVyKHByb2plY3RJZCkgfSA6IHt9KSxcbiAgICAgICAgfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgcHJldmlld0NvbnZlcnNhdGlvblRhc2tCcmllZihcbiAgICBpZDogc3RyaW5nLFxuICAgIG1lc3NhZ2VJZDogc3RyaW5nLFxuICAgIHNlcXVlbmNlOiBudW1iZXIsXG4gICAgYnJpZWY6IFRhc2tCcmllZixcbiAgICBwcm9qZWN0SWQ/OiBzdHJpbmcgfCBudWxsLFxuICAgIG1lbW9yeVBpbnM/OiBNZW1vcnlQaW5bXSxcbiAgKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPFRhc2tCcmllZlByZXZpZXc+KFxuICAgICAgXCIvYXBpL3YxL2NvbnZlcnNhdGlvbnMvXCIgK1xuICAgICAgICBpZGVudGlmaWVyKGlkKSArXG4gICAgICAgIFwiL21lc3NhZ2VzL1wiICtcbiAgICAgICAgaWRlbnRpZmllcihtZXNzYWdlSWQpICtcbiAgICAgICAgXCIvdGFzay1icmllZi9wcmV2aWV3XCIsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgIGV4cGVjdGVkX3NlcXVlbmNlOiBzZXF1ZW5jZSxcbiAgICAgICAgICBicmllZixcbiAgICAgICAgICAuLi4ocHJvamVjdElkID8geyBwcm9qZWN0X2lkOiBpZGVudGlmaWVyKHByb2plY3RJZCkgfSA6IHt9KSxcbiAgICAgICAgICAuLi4obWVtb3J5UGlucyAhPT0gdW5kZWZpbmVkID8geyBtZW1vcnlfcGluczogbWVtb3J5UGlucyB9IDoge30pLFxuICAgICAgICB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICBkaXNwYXRjaENvbnZlcnNhdGlvbk1lc3NhZ2UoXG4gICAgaWQ6IHN0cmluZyxcbiAgICBtZXNzYWdlSWQ6IHN0cmluZyxcbiAgICBzZXF1ZW5jZTogbnVtYmVyLFxuICAgIHByb2plY3RJZD86IHN0cmluZyB8IG51bGwsXG4gICAgbWVtb3J5UGlucz86IE1lbW9yeVBpbltdLFxuICAgIHJldmlld2VkQnJpZWY/OiBUYXNrQnJpZWYsXG4gICAgY2Fub25pY2FsRGlnZXN0Pzogc3RyaW5nLFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgcnVuX2lkOiBzdHJpbmc7XG4gICAgICBzdGF0ZTogc3RyaW5nO1xuICAgICAgcmVwbGF5ZWQ6IGJvb2xlYW47XG4gICAgfT4oXG4gICAgICBgL2FwaS92MS9jb252ZXJzYXRpb25zLyR7aWRlbnRpZmllcihpZCl9L21lc3NhZ2VzLyR7aWRlbnRpZmllcihtZXNzYWdlSWQpfS9kaXNwYXRjaGAsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgIGV4cGVjdGVkX3NlcXVlbmNlOiBzZXF1ZW5jZSxcbiAgICAgICAgICBvdXRwdXRfbGFuZ3VhZ2U6IHJldmlld2VkQnJpZWY/Lm91dHB1dF9sYW5ndWFnZSA/PyBcImF1dG9cIixcbiAgICAgICAgICAuLi4ocHJvamVjdElkID8geyBwcm9qZWN0X2lkOiBpZGVudGlmaWVyKHByb2plY3RJZCkgfSA6IHt9KSxcbiAgICAgICAgICAuLi4obWVtb3J5UGlucyAhPT0gdW5kZWZpbmVkID8geyBtZW1vcnlfcGluczogbWVtb3J5UGlucyB9IDoge30pLFxuICAgICAgICAgIC4uLihyZXZpZXdlZEJyaWVmICYmIGNhbm9uaWNhbERpZ2VzdFxuICAgICAgICAgICAgPyB7XG4gICAgICAgICAgICAgICAgcmV2aWV3ZWRfYnJpZWY6IHJldmlld2VkQnJpZWYsXG4gICAgICAgICAgICAgICAgZXhwZWN0ZWRfZGlnZXN0OiBjYW5vbmljYWxEaWdlc3QsXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIDoge30pLFxuICAgICAgICB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICBzdGVlckNvbnZlcnNhdGlvbkFnZW50KFxuICAgIGlkOiBzdHJpbmcsXG4gICAgbWVzc2FnZUlkOiBzdHJpbmcsXG4gICAgc2VxdWVuY2U6IG51bWJlcixcbiAgICBleHBlY3RlZFN0ZWVyaW5nUmV2aXNpb246IG51bWJlcixcbiAgICBpbnN0cnVjdGlvbjogc3RyaW5nLFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgcnVuX2lkOiBzdHJpbmc7XG4gICAgICBzdGF0ZTogc3RyaW5nO1xuICAgICAgc3RlZXJpbmdfcmV2aXNpb246IG51bWJlcjtcbiAgICAgIGV2ZW50X3NlcXVlbmNlOiBudW1iZXI7XG4gICAgfT4oXG4gICAgICBgL2FwaS92MS9jb252ZXJzYXRpb25zLyR7aWRlbnRpZmllcihpZCl9L21lc3NhZ2VzLyR7aWRlbnRpZmllcihtZXNzYWdlSWQpfS9zdGVlcmAsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgIGV4cGVjdGVkX3NlcXVlbmNlOiBzZXF1ZW5jZSxcbiAgICAgICAgICBleHBlY3RlZF9zdGVlcmluZ19yZXZpc2lvbjogZXhwZWN0ZWRTdGVlcmluZ1JldmlzaW9uLFxuICAgICAgICAgIGluc3RydWN0aW9uLFxuICAgICAgICB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICBjYW5jZWxDb252ZXJzYXRpb25BZ2VudChcbiAgICBpZDogc3RyaW5nLFxuICAgIG1lc3NhZ2VJZDogc3RyaW5nLFxuICAgIHNlcXVlbmNlOiBudW1iZXIsXG4gICAgZXZlbnRTZXF1ZW5jZTogbnVtYmVyLFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgcnVuX2lkOiBzdHJpbmc7XG4gICAgICBzdGF0ZTogc3RyaW5nO1xuICAgICAgZXZlbnRfc2VxdWVuY2U6IG51bWJlcjtcbiAgICB9PihcbiAgICAgIGAvYXBpL3YxL2NvbnZlcnNhdGlvbnMvJHtpZGVudGlmaWVyKGlkKX0vbWVzc2FnZXMvJHtpZGVudGlmaWVyKG1lc3NhZ2VJZCl9L2NhbmNlbGAsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgIGV4cGVjdGVkX3NlcXVlbmNlOiBzZXF1ZW5jZSxcbiAgICAgICAgICBleHBlY3RlZF9ldmVudF9zZXF1ZW5jZTogZXZlbnRTZXF1ZW5jZSxcbiAgICAgICAgfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgY29udmVyc2F0aW9uQWN0aXZpdHkoXG4gICAgaWQ6IHN0cmluZyxcbiAgICBzaWduYWw/OiBBYm9ydFNpZ25hbCxcbiAgICBhZnRlcj86IHN0cmluZyxcbiAgICBsaW1pdCA9IDUwLFxuICApIHtcbiAgICBjb25zdCBxdWVyeSA9XG4gICAgICBhZnRlciA9PT0gdW5kZWZpbmVkXG4gICAgICAgID8gXCJcIlxuICAgICAgICA6IGA/YWZ0ZXI9JHtlbmNvZGVVUklDb21wb25lbnQoYWZ0ZXIpfSZsaW1pdD0ke2xpbWl0fWA7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPENvbnZlcnNhdGlvbkFjdGl2aXR5UGFnZT4oXG4gICAgICBgL2FwaS92MS9jb252ZXJzYXRpb25zLyR7aWRlbnRpZmllcihpZCl9L2FjdGl2aXR5JHtxdWVyeX1gLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICApO1xuICB9LFxuXG4gIGFzeW5jIGNvbnZlcnNhdGlvbkFjdGl2aXR5SGlzdG9yeShpZDogc3RyaW5nLCBzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIC8vIEtleXNldC1yZXBsYXkgYWxsIGFjdGl2aXR5IGNhcmRzIChpbmNsdWRpbmcgb2xkZXIgdGhhbiB0aGUgbGF0ZXN0IDUwKS5cbiAgICAvLyBSZS1mZXRjaGluZyBpcyBpbnRlbnRpb25hbGx5IHJlYWQtb25seTogcnVuIHN0YXRlcyBtYXkgY2hhbmdlIHdpdGhvdXRcbiAgICAvLyBhIG5ldyBtZXNzYWdlLCBzbyBhIG1lc3NhZ2UgY3Vyc29yIGlzIG5vdCBhIHJ1bi1ldmVudCBzdWJzY3JpcHRpb24uXG4gICAgY29uc3QgaXRlbXM6IENvbnZlcnNhdGlvbkFjdGl2aXR5UmVjb3JkW10gPSBbXTtcbiAgICBsZXQgY3Vyc29yID0gXCJzdGFydFwiO1xuICAgIGZvciAobGV0IHBhZ2UgPSAwOyBwYWdlIDwgMjA7IHBhZ2UgKz0gMSkge1xuICAgICAgY29uc3QgcmVzdWx0ID0gYXdhaXQgdGhpcy5jb252ZXJzYXRpb25BY3Rpdml0eShpZCwgc2lnbmFsLCBjdXJzb3IsIDEwMCk7XG4gICAgICBpdGVtcy5wdXNoKC4uLnJlc3VsdC5pdGVtcyk7XG4gICAgICBpZiAoIXJlc3VsdC5oYXNfbW9yZSlcbiAgICAgICAgcmV0dXJuIHsgaXRlbXMsIG1lc3NhZ2Vfc2VxdWVuY2U6IHJlc3VsdC5tZXNzYWdlX3NlcXVlbmNlIH07XG4gICAgICBpZiAocmVzdWx0Lm5leHRfY3Vyc29yID09PSBjdXJzb3IpIHtcbiAgICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFxuICAgICAgICAgIFwiQ29udmVyc2F0aW9uIGFjdGl2aXR5IHBhZ2luYXRpb24gZGlkIG5vdCBhZHZhbmNlLlwiLFxuICAgICAgICApO1xuICAgICAgfVxuICAgICAgY3Vyc29yID0gcmVzdWx0Lm5leHRfY3Vyc29yO1xuICAgIH1cbiAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICBcIkNvbnZlcnNhdGlvbiBhY3Rpdml0eSBleGNlZWRzIHRoZSBzdXBwb3J0ZWQgcGFnZSBsaW1pdC5cIixcbiAgICApO1xuICB9LFxuXG4gIGRlbGV0ZUNvbnZlcnNhdGlvbihpZDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHsgaWQ6IHN0cmluZzsgZGVsZXRlZDogYm9vbGVhbiB9PihcbiAgICAgIGAvYXBpL3YxL2NvbnZlcnNhdGlvbnMvJHtpZGVudGlmaWVyKGlkKX1gLFxuICAgICAgeyBtZXRob2Q6IFwiREVMRVRFXCIgfSxcbiAgICApO1xuICB9LFxufSBzYXRpc2ZpZXMgVGhpc1R5cGU8XG4gIEVuZHBvaW50Q29udGV4dCAmIHtcbiAgICBjb252ZXJzYXRpb25BY3Rpdml0eShcbiAgICAgIGlkOiBzdHJpbmcsXG4gICAgICBzaWduYWw/OiBBYm9ydFNpZ25hbCxcbiAgICAgIGFmdGVyPzogc3RyaW5nLFxuICAgICAgbGltaXQ/OiBudW1iZXIsXG4gICAgKTogUHJvbWlzZTxDb252ZXJzYXRpb25BY3Rpdml0eVBhZ2U+O1xuICB9XG4+O1xuIiwgImltcG9ydCB7IHRyYW5zcG9ydEtleSwgdHlwZSBFbmRwb2ludENvbnRleHQgfSBmcm9tIFwiLi4vdHJhbnNwb3J0XCI7XG5pbXBvcnQgeyBpZGVudGlmaWVyIH0gZnJvbSBcIi4uL3ZhbGlkYXRpb25cIjtcbmltcG9ydCB0eXBlIHsgUHJvamVjdFJlY29yZCwgUHJvamVjdERldGFpbCB9IGZyb20gXCIuLi93b3JrLXR5cGVzXCI7XG5cbmV4cG9ydCBjb25zdCBwcm9qZWN0c0VuZHBvaW50cyA9IHtcbiAgcHJvamVjdHMoc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248eyBpdGVtczogUHJvamVjdFJlY29yZFtdIH0+KFxuICAgICAgXCIvYXBpL3YxL3Byb2plY3RzXCIsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gIH0sXG5cbiAgcHJvamVjdChpZDogc3RyaW5nLCBzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxQcm9qZWN0RGV0YWlsPihcbiAgICAgIGAvYXBpL3YxL3Byb2plY3RzLyR7aWRlbnRpZmllcihpZCl9YCxcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBjcmVhdGVQcm9qZWN0KG5hbWU6IHN0cmluZywgZGVzY3JpcHRpb246IHN0cmluZywga2V5OiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248UHJvamVjdFJlY29yZD4oXCIvYXBpL3YxL3Byb2plY3RzXCIsIHtcbiAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiLCBcIklkZW1wb3RlbmN5LUtleVwiOiBrZXkgfSxcbiAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgbmFtZSwgZGVzY3JpcHRpb24gfSksXG4gICAgfSk7XG4gIH0sXG5cbiAgZWRpdFByb2plY3QoaWQ6IHN0cmluZywgbmFtZTogc3RyaW5nLCBkZXNjcmlwdGlvbjogc3RyaW5nLCByZXZpc2lvbjogbnVtYmVyKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPFByb2plY3RSZWNvcmQ+KFxuICAgICAgYC9hcGkvdjEvcHJvamVjdHMvJHtpZGVudGlmaWVyKGlkKX1gLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUEFUQ0hcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgICAgbmFtZSxcbiAgICAgICAgICBkZXNjcmlwdGlvbixcbiAgICAgICAgICBleHBlY3RlZF9yZXZpc2lvbjogcmV2aXNpb24sXG4gICAgICAgIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIGxpbmtQcm9qZWN0UmVzb3VyY2UoXG4gICAgaWQ6IHN0cmluZyxcbiAgICByZXNvdXJjZVR5cGU6IFwiY29udmVyc2F0aW9uXCIgfCBcImRvY3VtZW50XCIsXG4gICAgcmVzb3VyY2VJZDogc3RyaW5nLFxuICAgIHJldmlzaW9uOiBudW1iZXIsXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxQcm9qZWN0RGV0YWlsPihcbiAgICAgIGAvYXBpL3YxL3Byb2plY3RzLyR7aWRlbnRpZmllcihpZCl9L3Jlc291cmNlc2AsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgIHJlc291cmNlX3R5cGU6IHJlc291cmNlVHlwZSxcbiAgICAgICAgICByZXNvdXJjZV9pZDogaWRlbnRpZmllcihyZXNvdXJjZUlkKSxcbiAgICAgICAgICBleHBlY3RlZF9yZXZpc2lvbjogcmV2aXNpb24sXG4gICAgICAgIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIHVubGlua1Byb2plY3RSZXNvdXJjZShcbiAgICBpZDogc3RyaW5nLFxuICAgIHJlc291cmNlVHlwZTogXCJjb252ZXJzYXRpb25cIiB8IFwiZG9jdW1lbnRcIixcbiAgICByZXNvdXJjZUlkOiBzdHJpbmcsXG4gICAgcmV2aXNpb246IG51bWJlcixcbiAgKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPFByb2plY3REZXRhaWw+KFxuICAgICAgYC9hcGkvdjEvcHJvamVjdHMvJHtpZGVudGlmaWVyKGlkKX0vcmVzb3VyY2VzLyR7cmVzb3VyY2VUeXBlfS8ke2lkZW50aWZpZXIocmVzb3VyY2VJZCl9YCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIkRFTEVURVwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgZXhwZWN0ZWRfcmV2aXNpb246IHJldmlzaW9uIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIGRlbGV0ZVByb2plY3QoaWQ6IHN0cmluZywgcmV2aXNpb246IG51bWJlcikge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7IG1lc3NhZ2U6IHN0cmluZyB9PihcbiAgICAgIGAvYXBpL3YxL3Byb2plY3RzLyR7aWRlbnRpZmllcihpZCl9YCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIkRFTEVURVwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgZXhwZWN0ZWRfcmV2aXNpb246IHJldmlzaW9uIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxufSBzYXRpc2ZpZXMgVGhpc1R5cGU8RW5kcG9pbnRDb250ZXh0PjtcbiIsICJpbXBvcnQgeyB0cmFuc3BvcnRLZXksIHR5cGUgRW5kcG9pbnRDb250ZXh0IH0gZnJvbSBcIi4uL3RyYW5zcG9ydFwiO1xuaW1wb3J0IHtcbiAgY29kZVJldmlld1JlcXVlc3RLZXksXG4gIGRpZ2VzdElkZW50aWZpZXIsXG4gIGlkZW50aWZpZXIsXG59IGZyb20gXCIuLi92YWxpZGF0aW9uXCI7XG5pbXBvcnQgdHlwZSB7XG4gIEZseUNvZGVTdGF0dXMsXG4gIEZseVdvcmtzcGFjZUZpbGUsXG4gIEZseVdvcmtzcGFjZU1hbmlmZXN0LFxuICBGbHlXb3Jrc3BhY2VTeW5jLFxuICBGbHlQYXRjaFByb3Bvc2FsLFxuICBGbHlSZXBvc2l0b3J5VGVzdCxcbiAgRmx5VGVzdE9wdGlvbnMsXG4gIEZseVRlc3RBZG1pc3Npb24sXG59IGZyb20gXCIuLi9mbHktdHlwZXNcIjtcblxuZXhwb3J0IGNvbnN0IGZseUVuZHBvaW50cyA9IHtcbiAgZmx5Q29kZVN0YXR1cyhzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxGbHlDb2RlU3RhdHVzPihcIi9hcGkvdjEvZmx5L2NvZGUvc3RhdHVzXCIsIHtcbiAgICAgIHNpZ25hbCxcbiAgICB9KTtcbiAgfSxcblxuICBmbHlXb3Jrc3BhY2UocHJvamVjdElkOiBzdHJpbmcsIHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEZseVdvcmtzcGFjZU1hbmlmZXN0PihcbiAgICAgIGAvYXBpL3YxL3Byb2plY3RzLyR7aWRlbnRpZmllcihwcm9qZWN0SWQpfS9mbHkvd29ya3NwYWNlYCxcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBzeW5jRmx5V29ya3NwYWNlKHByb2plY3RJZDogc3RyaW5nLCBwYXlsb2FkOiBGbHlXb3Jrc3BhY2VTeW5jKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPFxuICAgICAgT21pdDxGbHlXb3Jrc3BhY2VNYW5pZmVzdCwgXCJmaWxlc1wiPiAmIHtcbiAgICAgICAgZmlsZXM6IEFycmF5PFxuICAgICAgICAgIFBpY2s8Rmx5V29ya3NwYWNlRmlsZSwgXCJwYXRoXCIgfCBcInNoYTI1NlwiIHwgXCJieXRlX3NpemVcIiB8IFwib3JpZ2luXCI+XG4gICAgICAgID47XG4gICAgICB9XG4gICAgPihgL2FwaS92MS9wcm9qZWN0cy8ke2lkZW50aWZpZXIocHJvamVjdElkKX0vZmx5L3dvcmtzcGFjZWAsIHtcbiAgICAgIG1ldGhvZDogXCJQVVRcIixcbiAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHBheWxvYWQpLFxuICAgIH0pO1xuICB9LFxuXG4gIGZseVBhdGNoUHJvcG9zYWxzKHByb2plY3RJZDogc3RyaW5nLCBzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxGbHlQYXRjaFByb3Bvc2FsW10+KFxuICAgICAgYC9hcGkvdjEvcHJvamVjdHMvJHtpZGVudGlmaWVyKHByb2plY3RJZCl9L2ZseS9wYXRjaC1wcm9wb3NhbHNgLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICApO1xuICB9LFxuXG4gIGdlbmVyYXRlRmx5UGF0Y2goXG4gICAgcHJvamVjdElkOiBzdHJpbmcsXG4gICAgcmV2aXNpb246IG51bWJlcixcbiAgICBpbnN0cnVjdGlvbjogc3RyaW5nLFxuICAgIGtleTogc3RyaW5nLFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldXG4gICAgICAucmVzcG9uc2UoXG4gICAgICAgIGAvYXBpL3YxL3Byb2plY3RzLyR7aWRlbnRpZmllcihwcm9qZWN0SWQpfS9mbHkvcGF0Y2gtcHJvcG9zYWxzL2dlbmVyYXRlYCxcbiAgICAgICAge1xuICAgICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgICAgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsXG4gICAgICAgICAgICBcIklkZW1wb3RlbmN5LUtleVwiOiBjb2RlUmV2aWV3UmVxdWVzdEtleShrZXkpLFxuICAgICAgICAgIH0sXG4gICAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBleHBlY3RlZF9yZXZpc2lvbjogcmV2aXNpb24sIGluc3RydWN0aW9uIH0pLFxuICAgICAgICB9LFxuICAgICAgICA3NTAwMCxcbiAgICAgIClcbiAgICAgIC50aGVuKChyZXNwb25zZSkgPT4gcmVzcG9uc2UuanNvbigpIGFzIFByb21pc2U8Rmx5UGF0Y2hQcm9wb3NhbD4pO1xuICB9LFxuXG4gIGZseVBhdGNoUHJvcG9zYWwoXG4gICAgcHJvamVjdElkOiBzdHJpbmcsXG4gICAgcHJvcG9zYWxJZDogc3RyaW5nLFxuICAgIHNpZ25hbD86IEFib3J0U2lnbmFsLFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248Rmx5UGF0Y2hQcm9wb3NhbD4oXG4gICAgICBgL2FwaS92MS9wcm9qZWN0cy8ke2lkZW50aWZpZXIocHJvamVjdElkKX0vZmx5L3BhdGNoLXByb3Bvc2Fscy8ke2lkZW50aWZpZXIocHJvcG9zYWxJZCl9YCxcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICByZXZpZXdGbHlQYXRjaChcbiAgICBwcm9qZWN0SWQ6IHN0cmluZyxcbiAgICBwcm9wb3NhbElkOiBzdHJpbmcsXG4gICAgZGlnZXN0OiBzdHJpbmcsXG4gICAgZGVjaXNpb246IFwiYXBwcm92ZVwiIHwgXCJyZWplY3RcIixcbiAgKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEZseVBhdGNoUHJvcG9zYWw+KFxuICAgICAgYC9hcGkvdjEvcHJvamVjdHMvJHtpZGVudGlmaWVyKHByb2plY3RJZCl9L2ZseS9wYXRjaC1wcm9wb3NhbHMvJHtpZGVudGlmaWVyKHByb3Bvc2FsSWQpfS9yZXZpZXdgLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHtcbiAgICAgICAgICByZXZpZXdfc2hhMjU2OiBkaWdlc3RJZGVudGlmaWVyKGRpZ2VzdCksXG4gICAgICAgICAgZGVjaXNpb24sXG4gICAgICAgIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIGFwcGx5Rmx5UGF0Y2gocHJvamVjdElkOiBzdHJpbmcsIHByb3Bvc2FsSWQ6IHN0cmluZywgZGlnZXN0OiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248Rmx5V29ya3NwYWNlTWFuaWZlc3Q+KFxuICAgICAgYC9hcGkvdjEvcHJvamVjdHMvJHtpZGVudGlmaWVyKHByb2plY3RJZCl9L2ZseS9wYXRjaC1wcm9wb3NhbHMvJHtpZGVudGlmaWVyKHByb3Bvc2FsSWQpfS9hcHBseWAsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyByZXZpZXdfc2hhMjU2OiBkaWdlc3RJZGVudGlmaWVyKGRpZ2VzdCkgfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgZmx5UmVwb3NpdG9yeVRlc3RzKHByb2plY3RJZDogc3RyaW5nLCBzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7IGl0ZW1zOiBGbHlSZXBvc2l0b3J5VGVzdFtdIH0+KFxuICAgICAgYC9hcGkvdjEvcHJvamVjdHMvJHtpZGVudGlmaWVyKHByb2plY3RJZCl9L2ZseS90ZXN0c2AsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gIH0sXG5cbiAgZmx5UmVwb3NpdG9yeVRlc3QoXG4gICAgcHJvamVjdElkOiBzdHJpbmcsXG4gICAgZXhlY3V0aW9uSWQ6IHN0cmluZyxcbiAgICBzaWduYWw/OiBBYm9ydFNpZ25hbCxcbiAgKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEZseVJlcG9zaXRvcnlUZXN0PihcbiAgICAgIGAvYXBpL3YxL3Byb2plY3RzLyR7aWRlbnRpZmllcihwcm9qZWN0SWQpfS9mbHkvdGVzdHMvJHtpZGVudGlmaWVyKGV4ZWN1dGlvbklkKX1gLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICApO1xuICB9LFxuXG4gIHJ1bkZseVJlcG9zaXRvcnlUZXN0cyhcbiAgICBwcm9qZWN0SWQ6IHN0cmluZyxcbiAgICByZXZpc2lvbjogbnVtYmVyLFxuICAgIGtleTogc3RyaW5nLFxuICAgIHByb3Bvc2FsSWQ/OiBzdHJpbmcsXG4gICAgb3B0aW9ucz86IEZseVRlc3RPcHRpb25zLFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248Rmx5VGVzdEFkbWlzc2lvbj4oXG4gICAgICBgL2FwaS92MS9wcm9qZWN0cy8ke2lkZW50aWZpZXIocHJvamVjdElkKX0vZmx5L3Rlc3RzYCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgIFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiLFxuICAgICAgICAgIFwiSWRlbXBvdGVuY3ktS2V5XCI6IGNvZGVSZXZpZXdSZXF1ZXN0S2V5KGtleSksXG4gICAgICAgIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHtcbiAgICAgICAgICBleHBlY3RlZF9yZXZpc2lvbjogcmV2aXNpb24sXG4gICAgICAgICAgLi4uKHByb3Bvc2FsSWQgPyB7IHBhdGNoX3Byb3Bvc2FsX2lkOiBpZGVudGlmaWVyKHByb3Bvc2FsSWQpIH0gOiB7fSksXG4gICAgICAgICAgLi4uKG9wdGlvbnNcbiAgICAgICAgICAgID8ge1xuICAgICAgICAgICAgICAgIHByb2ZpbGU6IG9wdGlvbnMucHJvZmlsZSxcbiAgICAgICAgICAgICAgICAuLi4ob3B0aW9ucy5jYXNlX21hbmlmZXN0X3BhdGhcbiAgICAgICAgICAgICAgICAgID8geyBjYXNlX21hbmlmZXN0X3BhdGg6IG9wdGlvbnMuY2FzZV9tYW5pZmVzdF9wYXRoIH1cbiAgICAgICAgICAgICAgICAgIDoge30pLFxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICA6IHt9KSxcbiAgICAgICAgfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgY2FuY2VsRmx5UmVwb3NpdG9yeVRlc3QocHJvamVjdElkOiBzdHJpbmcsIGV4ZWN1dGlvbklkOiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248Rmx5UmVwb3NpdG9yeVRlc3Q+KFxuICAgICAgYC9hcGkvdjEvcHJvamVjdHMvJHtpZGVudGlmaWVyKHByb2plY3RJZCl9L2ZseS90ZXN0cy8ke2lkZW50aWZpZXIoZXhlY3V0aW9uSWQpfWAsXG4gICAgICB7IG1ldGhvZDogXCJERUxFVEVcIiB9LFxuICAgICk7XG4gIH0sXG5cbiAgZ2VuZXJhdGVGbHlSZXBhaXIocHJvamVjdElkOiBzdHJpbmcsIGV4ZWN1dGlvbklkOiBzdHJpbmcsIGtleTogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XVxuICAgICAgLnJlc3BvbnNlKFxuICAgICAgICBgL2FwaS92MS9wcm9qZWN0cy8ke2lkZW50aWZpZXIocHJvamVjdElkKX0vZmx5L3Rlc3RzLyR7aWRlbnRpZmllcihleGVjdXRpb25JZCl9L3JlcGFpcmAsXG4gICAgICAgIHtcbiAgICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICAgIGhlYWRlcnM6IHsgXCJJZGVtcG90ZW5jeS1LZXlcIjogY29kZVJldmlld1JlcXVlc3RLZXkoa2V5KSB9LFxuICAgICAgICB9LFxuICAgICAgICA3NTAwMCxcbiAgICAgIClcbiAgICAgIC50aGVuKChyZXNwb25zZSkgPT4gcmVzcG9uc2UuanNvbigpIGFzIFByb21pc2U8Rmx5UGF0Y2hQcm9wb3NhbD4pO1xuICB9LFxufSBzYXRpc2ZpZXMgVGhpc1R5cGU8RW5kcG9pbnRDb250ZXh0PjtcbiIsICJpbXBvcnQgeyB0cmFuc3BvcnRLZXksIHR5cGUgRW5kcG9pbnRDb250ZXh0IH0gZnJvbSBcIi4uL3RyYW5zcG9ydFwiO1xuaW1wb3J0IHsgaWRlbnRpZmllciB9IGZyb20gXCIuLi92YWxpZGF0aW9uXCI7XG5pbXBvcnQgdHlwZSB7XG4gIEdpdEh1YlN0YXR1cyxcbiAgR2l0SHViUmVwb3NpdG9yeSxcbiAgR2l0SHViSW5zdGFsbGF0aW9uLFxuICBHaXRIdWJSZXBvc2l0b3J5QmluZGluZyxcbiAgR2l0SHViUmVwb3NpdG9yeVRyZWUsXG4gIEdpdEh1YlJlcG9zaXRvcnlGaWxlLFxufSBmcm9tIFwiLi4vZmx5LXR5cGVzXCI7XG5cbmV4cG9ydCBjb25zdCBnaXRodWJFbmRwb2ludHMgPSB7XG4gIGdpdGh1YlN0YXR1cyhzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxHaXRIdWJTdGF0dXM+KFwiL2FwaS92MS9naXRodWIvc3RhdHVzXCIsIHtcbiAgICAgIHNpZ25hbCxcbiAgICB9KTtcbiAgfSxcblxuICBnaXRodWJTdGFydChwcm9qZWN0SWQ6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICBhdXRob3JpemF0aW9uX3VybDogc3RyaW5nO1xuICAgICAgZXhwaXJlc19pbl9zZWNvbmRzOiBudW1iZXI7XG4gICAgfT4oYC9hcGkvdjEvcHJvamVjdHMvJHtpZGVudGlmaWVyKHByb2plY3RJZCl9L2dpdGh1Yi9jb25uZWN0L3N0YXJ0YCwge1xuICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICB9KTtcbiAgfSxcblxuICBnaXRodWJGaW5pc2hPQXV0aChjb2RlOiBzdHJpbmcsIHN0YXRlOiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgZ2l0aHViX2xvZ2luOiBzdHJpbmc7XG4gICAgICBnaXRodWJfdXNlcl9pZDogbnVtYmVyO1xuICAgICAgaW5zdGFsbF91cmw6IHN0cmluZztcbiAgICAgIHN0YXRlOiBzdHJpbmc7XG4gICAgICBleHBpcmVzX2luX3NlY29uZHM6IG51bWJlcjtcbiAgICB9PihcIi9hcGkvdjEvZ2l0aHViL2Nvbm5lY3QvZmluaXNoXCIsIHtcbiAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IGNvZGUsIHN0YXRlIH0pLFxuICAgIH0pO1xuICB9LFxuXG4gIGdpdGh1YkNvbXBsZXRlSW5zdGFsbChzdGF0ZTogc3RyaW5nLCBpbnN0YWxsYXRpb25JZDogbnVtYmVyKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIHByb2plY3RfaWQ6IHN0cmluZztcbiAgICAgIGluc3RhbGxhdGlvbjogR2l0SHViSW5zdGFsbGF0aW9uO1xuICAgICAgcmVwb3NpdG9yaWVzOiBHaXRIdWJSZXBvc2l0b3J5W107XG4gICAgfT4oXCIvYXBpL3YxL2dpdGh1Yi9jb25uZWN0L2NvbXBsZXRlXCIsIHtcbiAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IHN0YXRlLCBpbnN0YWxsYXRpb25faWQ6IGluc3RhbGxhdGlvbklkIH0pLFxuICAgIH0pO1xuICB9LFxuXG4gIGdpdGh1Ykluc3RhbGxhdGlvbnMoc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248eyBpdGVtczogR2l0SHViSW5zdGFsbGF0aW9uW10gfT4oXG4gICAgICBcIi9hcGkvdjEvZ2l0aHViL2luc3RhbGxhdGlvbnNcIixcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBnaXRodWJSZXBvc2l0b3JpZXMoaW5zdGFsbGF0aW9uUmVjb3JkSWQ6IHN0cmluZywgc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgaW5zdGFsbGF0aW9uOiBzdHJpbmc7XG4gICAgICByZXBvc2l0b3JpZXM6IEdpdEh1YlJlcG9zaXRvcnlbXTtcbiAgICB9PihcbiAgICAgIGAvYXBpL3YxL2dpdGh1Yi9pbnN0YWxsYXRpb25zLyR7aWRlbnRpZmllcihpbnN0YWxsYXRpb25SZWNvcmRJZCl9L3JlcG9zaXRvcmllc2AsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gIH0sXG5cbiAgZ2l0aHViUmVwb3NpdG9yeShwcm9qZWN0SWQ6IHN0cmluZywgc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgcmVwb3NpdG9yeTogR2l0SHViUmVwb3NpdG9yeUJpbmRpbmcgfCBudWxsO1xuICAgIH0+KGAvYXBpL3YxL3Byb2plY3RzLyR7aWRlbnRpZmllcihwcm9qZWN0SWQpfS9naXRodWIvcmVwb3NpdG9yeWAsIHtcbiAgICAgIHNpZ25hbCxcbiAgICB9KTtcbiAgfSxcblxuICBnaXRodWJCaW5kUmVwb3NpdG9yeShcbiAgICBwcm9qZWN0SWQ6IHN0cmluZyxcbiAgICBpbnN0YWxsYXRpb25SZWNvcmRJZDogc3RyaW5nLFxuICAgIHJlcG9zaXRvcnlJZDogbnVtYmVyLFxuICAgIGV4cGVjdGVkUmV2aXNpb246IG51bWJlcixcbiAgKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEdpdEh1YlJlcG9zaXRvcnlCaW5kaW5nPihcbiAgICAgIGAvYXBpL3YxL3Byb2plY3RzLyR7aWRlbnRpZmllcihwcm9qZWN0SWQpfS9naXRodWIvcmVwb3NpdG9yeWAsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQVVRcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgICAgaW5zdGFsbGF0aW9uX3JlY29yZF9pZDogaWRlbnRpZmllcihpbnN0YWxsYXRpb25SZWNvcmRJZCksXG4gICAgICAgICAgcmVwb3NpdG9yeV9pZDogcmVwb3NpdG9yeUlkLFxuICAgICAgICAgIGV4cGVjdGVkX3JldmlzaW9uOiBleHBlY3RlZFJldmlzaW9uLFxuICAgICAgICB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICBnaXRodWJEaXNjb25uZWN0UmVwb3NpdG9yeShwcm9qZWN0SWQ6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7IG1lc3NhZ2U6IHN0cmluZyB9PihcbiAgICAgIGAvYXBpL3YxL3Byb2plY3RzLyR7aWRlbnRpZmllcihwcm9qZWN0SWQpfS9naXRodWIvcmVwb3NpdG9yeWAsXG4gICAgICB7IG1ldGhvZDogXCJERUxFVEVcIiB9LFxuICAgICk7XG4gIH0sXG5cbiAgZ2l0aHViRGlzY29ubmVjdEluc3RhbGxhdGlvbihpbnN0YWxsYXRpb25SZWNvcmRJZDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHsgbWVzc2FnZTogc3RyaW5nIH0+KFxuICAgICAgYC9hcGkvdjEvZ2l0aHViL2luc3RhbGxhdGlvbnMvJHtpZGVudGlmaWVyKGluc3RhbGxhdGlvblJlY29yZElkKX1gLFxuICAgICAgeyBtZXRob2Q6IFwiREVMRVRFXCIgfSxcbiAgICApO1xuICB9LFxuXG4gIGdpdGh1YlJlcG9zaXRvcnlUcmVlKHByb2plY3RJZDogc3RyaW5nLCBzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxHaXRIdWJSZXBvc2l0b3J5VHJlZT4oXG4gICAgICBgL2FwaS92MS9wcm9qZWN0cy8ke2lkZW50aWZpZXIocHJvamVjdElkKX0vZ2l0aHViL3JlcG9zaXRvcnkvdHJlZWAsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gIH0sXG5cbiAgZ2l0aHViUmVwb3NpdG9yeUZpbGUoXG4gICAgcHJvamVjdElkOiBzdHJpbmcsXG4gICAgcGF0aDogc3RyaW5nLFxuICAgIGNvbW1pdFNoYTogc3RyaW5nLFxuICAgIHNpZ25hbD86IEFib3J0U2lnbmFsLFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248R2l0SHViUmVwb3NpdG9yeUZpbGU+KFxuICAgICAgYC9hcGkvdjEvcHJvamVjdHMvJHtpZGVudGlmaWVyKHByb2plY3RJZCl9L2dpdGh1Yi9yZXBvc2l0b3J5L2ZpbGU/cGF0aD0ke2VuY29kZVVSSUNvbXBvbmVudChwYXRoKX0mY29tbWl0X3NoYT0ke2VuY29kZVVSSUNvbXBvbmVudChjb21taXRTaGEpfWAsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gIH0sXG59IHNhdGlzZmllcyBUaGlzVHlwZTxFbmRwb2ludENvbnRleHQ+O1xuIiwgImltcG9ydCB7IHRyYW5zcG9ydEtleSwgdHlwZSBFbmRwb2ludENvbnRleHQgfSBmcm9tIFwiLi4vdHJhbnNwb3J0XCI7XG5pbXBvcnQgeyBpZGVudGlmaWVyIH0gZnJvbSBcIi4uL3ZhbGlkYXRpb25cIjtcbmltcG9ydCB0eXBlIHsgQ29ubmVjdGVkQWNjb3VudCB9IGZyb20gXCIuLi93b3JrLXR5cGVzXCI7XG5pbXBvcnQgdHlwZSB7XG4gIENvbm5lY3RvclJlYWRHcmFudCxcbiAgQ29ubmVjdG9yUmVhZFN1YnNjcmlwdGlvbixcbn0gZnJvbSBcIi4uL2FnZW50LXR5cGVzXCI7XG5cbmV4cG9ydCBjb25zdCBjb25uZWN0aW9uc0VuZHBvaW50cyA9IHtcbiAgY29ubmVjdGlvbnMoc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgZW5hYmxlZDogYm9vbGVhbjtcbiAgICAgIHJlYWRzX2VuYWJsZWQ6IGJvb2xlYW47XG4gICAgICByZW1pbmRlcnNfZW5hYmxlZDogYm9vbGVhbjtcbiAgICAgIGRvY3VtZW50X3NoYXJpbmdfZW5hYmxlZDogYm9vbGVhbjtcbiAgICAgIHRocmVhZGluZ19lbmFibGVkOiBib29sZWFuO1xuICAgICAgc29jaWFsX3B1Ymxpc2hpbmdfZW5hYmxlZDogYm9vbGVhbjtcbiAgICAgIHBlcnNvbmFsX3RyYW5zYWN0aW9uc19lbmFibGVkOiBib29sZWFuO1xuICAgICAgcmVzdGF1cmFudF9yZXNlcnZhdGlvbnNfZW5hYmxlZDogYm9vbGVhbjtcbiAgICAgIHRyYW5zYWN0aW9uX29wZXJhdGlvbnM/OiBzdHJpbmdbXTtcbiAgICAgIGNvbm5lY3Rpb25zOiBDb25uZWN0ZWRBY2NvdW50W107XG4gICAgfT4oXCIvYXBpL3YxL2Nvbm5lY3Rpb25zXCIsIHsgc2lnbmFsIH0pO1xuICB9LFxuXG4gIGNvbm5lY3RHb29nbGUoXG4gICAgY2FwYWJpbGl0eTogXCJlbWFpbFwiIHwgXCJjYWxlbmRhclwiIHwgXCJkcml2ZVwiIHwgXCJlbWFpbF9yZWFkXCIgfCBcImNhbGVuZGFyX3JlYWRcIixcbiAgKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIGF1dGhvcml6YXRpb25fdXJsOiBzdHJpbmc7XG4gICAgICBzdGF0ZTogc3RyaW5nO1xuICAgIH0+KFwiL2FwaS92MS9jb25uZWN0aW9ucy9nb29nbGUvc3RhcnRcIiwge1xuICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgY2FwYWJpbGl0eSB9KSxcbiAgICB9KTtcbiAgfSxcblxuICBmaW5pc2hHb29nbGUoY29kZTogc3RyaW5nLCBzdGF0ZTogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XVxuICAgICAgLnJlc3BvbnNlKFxuICAgICAgICBcIi9hcGkvdjEvY29ubmVjdGlvbnMvZ29vZ2xlL2ZpbmlzaFwiLFxuICAgICAgICB7XG4gICAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBjb2RlLCBzdGF0ZSB9KSxcbiAgICAgICAgfSxcbiAgICAgICAgNDUwMDAsXG4gICAgICApXG4gICAgICAudGhlbigocmVzcG9uc2UpID0+IHJlc3BvbnNlLmpzb24oKSBhcyBQcm9taXNlPENvbm5lY3RlZEFjY291bnQ+KTtcbiAgfSxcblxuICBjb25uZWN0TWljcm9zb2Z0KFxuICAgIGNhcGFiaWxpdHk6IFwiZW1haWxcIiB8IFwiY2FsZW5kYXJcIiB8IFwiZW1haWxfcmVhZFwiIHwgXCJjYWxlbmRhcl9yZWFkXCIsXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICBhdXRob3JpemF0aW9uX3VybDogc3RyaW5nO1xuICAgICAgc3RhdGU6IHN0cmluZztcbiAgICB9PihcIi9hcGkvdjEvY29ubmVjdGlvbnMvbWljcm9zb2Z0L3N0YXJ0XCIsIHtcbiAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IGNhcGFiaWxpdHkgfSksXG4gICAgfSk7XG4gIH0sXG5cbiAgZmluaXNoTWljcm9zb2Z0KGNvZGU6IHN0cmluZywgc3RhdGU6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV1cbiAgICAgIC5yZXNwb25zZShcbiAgICAgICAgXCIvYXBpL3YxL2Nvbm5lY3Rpb25zL21pY3Jvc29mdC9maW5pc2hcIixcbiAgICAgICAge1xuICAgICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgY29kZSwgc3RhdGUgfSksXG4gICAgICAgIH0sXG4gICAgICAgIDQ1MDAwLFxuICAgICAgKVxuICAgICAgLnRoZW4oKHJlc3BvbnNlKSA9PiByZXNwb25zZS5qc29uKCkgYXMgUHJvbWlzZTxDb25uZWN0ZWRBY2NvdW50Pik7XG4gIH0sXG5cbiAgY29ubmVjdExpbmtlZEluKCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICBhdXRob3JpemF0aW9uX3VybDogc3RyaW5nO1xuICAgICAgc3RhdGU6IHN0cmluZztcbiAgICB9PihcIi9hcGkvdjEvY29ubmVjdGlvbnMvbGlua2VkaW4vc3RhcnRcIiwge1xuICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgY2FwYWJpbGl0eTogXCJzb2NpYWxcIiB9KSxcbiAgICB9KTtcbiAgfSxcblxuICBmaW5pc2hMaW5rZWRJbihjb2RlOiBzdHJpbmcsIHN0YXRlOiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldXG4gICAgICAucmVzcG9uc2UoXG4gICAgICAgIFwiL2FwaS92MS9jb25uZWN0aW9ucy9saW5rZWRpbi9maW5pc2hcIixcbiAgICAgICAge1xuICAgICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgY29kZSwgc3RhdGUgfSksXG4gICAgICAgIH0sXG4gICAgICAgIDQ1MDAwLFxuICAgICAgKVxuICAgICAgLnRoZW4oKHJlc3BvbnNlKSA9PiByZXNwb25zZS5qc29uKCkgYXMgUHJvbWlzZTxDb25uZWN0ZWRBY2NvdW50Pik7XG4gIH0sXG5cbiAgZGlzY29ubmVjdChpZDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHsgbWVzc2FnZTogc3RyaW5nIH0+KFxuICAgICAgYC9hcGkvdjEvY29ubmVjdGlvbnMvJHtpZGVudGlmaWVyKGlkKX1gLFxuICAgICAgeyBtZXRob2Q6IFwiREVMRVRFXCIgfSxcbiAgICApO1xuICB9LFxuXG4gIGNvbm5lY3RvclJlYWRHcmFudHMoc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgZW5hYmxlZDogYm9vbGVhbjtcbiAgICAgIGdyYW50czogQ29ubmVjdG9yUmVhZEdyYW50W107XG4gICAgfT4oXCIvYXBpL3YxL2Nvbm5lY3Rvci1yZWFkLWdyYW50c1wiLCB7IHNpZ25hbCB9KTtcbiAgfSxcblxuICBjcmVhdGVDb25uZWN0b3JSZWFkR3JhbnQoXG4gICAgY29ubmVjdGlvbklkOiBzdHJpbmcsXG4gICAgZXhwaXJlc0F0OiBzdHJpbmcsXG4gICAga2V5OiBzdHJpbmcsXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxDb25uZWN0b3JSZWFkR3JhbnQ+KFxuICAgICAgXCIvYXBpL3YxL2Nvbm5lY3Rvci1yZWFkLWdyYW50c1wiLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiLCBcIklkZW1wb3RlbmN5LUtleVwiOiBrZXkgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgIGNvbm5lY3Rpb25faWQ6IGlkZW50aWZpZXIoY29ubmVjdGlvbklkKSxcbiAgICAgICAgICBwdXJwb3NlOiBcImFnZW50X2NvbnRleHRcIixcbiAgICAgICAgICBkZXN0aW5hdGlvbjogXCJwbGFubmVyX2NvbnRleHRcIixcbiAgICAgICAgICBleHBpcmVzX2F0OiBleHBpcmVzQXQsXG4gICAgICAgIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIHJldm9rZUNvbm5lY3RvclJlYWRHcmFudChpZDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPENvbm5lY3RvclJlYWRHcmFudD4oXG4gICAgICBgL2FwaS92MS9jb25uZWN0b3ItcmVhZC1ncmFudHMvJHtpZGVudGlmaWVyKGlkKX1gLFxuICAgICAgeyBtZXRob2Q6IFwiREVMRVRFXCIgfSxcbiAgICApO1xuICB9LFxuXG4gIHN5bmNDb25uZWN0b3JSZWFkR3JhbnQoaWQ6IHN0cmluZywgZm9yY2VGdWxsID0gZmFsc2UpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldXG4gICAgICAucmVzcG9uc2UoXG4gICAgICAgIGAvYXBpL3YxL2Nvbm5lY3Rvci1yZWFkLWdyYW50cy8ke2lkZW50aWZpZXIoaWQpfS9zeW5jYCxcbiAgICAgICAge1xuICAgICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgZm9yY2VfZnVsbDogZm9yY2VGdWxsLCBtYXhfaXRlbXM6IDMwIH0pLFxuICAgICAgICB9LFxuICAgICAgICA2NTAwMCxcbiAgICAgIClcbiAgICAgIC50aGVuKFxuICAgICAgICAocmVzcG9uc2UpID0+XG4gICAgICAgICAgcmVzcG9uc2UuanNvbigpIGFzIFByb21pc2U8e1xuICAgICAgICAgICAgZ3JhbnRfaWQ6IHN0cmluZztcbiAgICAgICAgICAgIGluc2VydGVkOiBudW1iZXI7XG4gICAgICAgICAgICB1cGRhdGVkOiBudW1iZXI7XG4gICAgICAgICAgICBkZWxldGVkOiBudW1iZXI7XG4gICAgICAgICAgICBpZ25vcmVkOiBudW1iZXI7XG4gICAgICAgICAgICBjdXJzb3JfcmVjb3ZlcmVkOiBib29sZWFuO1xuICAgICAgICAgIH0+LFxuICAgICAgKTtcbiAgfSxcblxuICBzdWJzY3JpYmVDb25uZWN0b3JSZWFkR3JhbnQoaWQ6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxDb25uZWN0b3JSZWFkU3Vic2NyaXB0aW9uPihcbiAgICAgIGAvYXBpL3YxL2Nvbm5lY3Rvci1yZWFkLWdyYW50cy8ke2lkZW50aWZpZXIoaWQpfS9zdWJzY3JpYmVgLFxuICAgICAgeyBtZXRob2Q6IFwiUE9TVFwiIH0sXG4gICAgKTtcbiAgfSxcblxuICBjb25uZWN0b3JSZWFkU3Vic2NyaXB0aW9uKGlkOiBzdHJpbmcsIHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIHN1YnNjcmlwdGlvbjogQ29ubmVjdG9yUmVhZFN1YnNjcmlwdGlvbiB8IG51bGw7XG4gICAgfT4oYC9hcGkvdjEvY29ubmVjdG9yLXJlYWQtZ3JhbnRzLyR7aWRlbnRpZmllcihpZCl9L3N1YnNjcmlwdGlvbmAsIHtcbiAgICAgIHNpZ25hbCxcbiAgICB9KTtcbiAgfSxcbn0gc2F0aXNmaWVzIFRoaXNUeXBlPEVuZHBvaW50Q29udGV4dD47XG4iLCAiaW1wb3J0IHsgdHJhbnNwb3J0S2V5LCB0eXBlIEVuZHBvaW50Q29udGV4dCB9IGZyb20gXCIuLi90cmFuc3BvcnRcIjtcbmltcG9ydCB7IGlkZW50aWZpZXIgfSBmcm9tIFwiLi4vdmFsaWRhdGlvblwiO1xuaW1wb3J0IHR5cGUge1xuICBCcm93c2VyU2Vzc2lvbixcbiAgQnJvd3NlckNvbW1hbmQsXG4gIEJyb3dzZXJGb3JtRmllbGQsXG59IGZyb20gXCIuLi9hZ2VudC10eXBlc1wiO1xuXG5leHBvcnQgY29uc3QgYnJvd3NlckVuZHBvaW50cyA9IHtcbiAgYnJvd3NlclNlc3Npb25zKHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIGVuYWJsZWQ6IGJvb2xlYW47XG4gICAgICBzZXNzaW9uczogQnJvd3NlclNlc3Npb25bXTtcbiAgICB9PihcIi9hcGkvdjEvYnJvd3Nlci1zZXNzaW9uc1wiLCB7IHNpZ25hbCB9KTtcbiAgfSxcblxuICBicm93c2VyU2Vzc2lvbihpZDogc3RyaW5nLCBzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxCcm93c2VyU2Vzc2lvbj4oXG4gICAgICBgL2FwaS92MS9icm93c2VyLXNlc3Npb25zLyR7aWRlbnRpZmllcihpZCl9YCxcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBjcmVhdGVCcm93c2VyU2Vzc2lvbihcbiAgICBwdXJwb3NlOiBcInJlc2VhcmNoXCIgfCBcImZvcm1fcHJlcGFyZVwiLFxuICAgIHN0YXJ0VXJsOiBzdHJpbmcsXG4gICAga2V5OiBzdHJpbmcsXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxCcm93c2VyU2Vzc2lvbj4oXCIvYXBpL3YxL2Jyb3dzZXItc2Vzc2lvbnNcIiwge1xuICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsIFwiSWRlbXBvdGVuY3ktS2V5XCI6IGtleSB9LFxuICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBwdXJwb3NlLCBzdGFydF91cmw6IHN0YXJ0VXJsIH0pLFxuICAgIH0pO1xuICB9LFxuXG4gIGJyb3dzZXJDb21tYW5kcyhpZDogc3RyaW5nLCBzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7IGNvbW1hbmRzOiBCcm93c2VyQ29tbWFuZFtdIH0+KFxuICAgICAgYC9hcGkvdjEvYnJvd3Nlci1zZXNzaW9ucy8ke2lkZW50aWZpZXIoaWQpfS9jb21tYW5kc2AsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gIH0sXG5cbiAgbmF2aWdhdGVCcm93c2VyKGlkOiBzdHJpbmcsIHVybDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEJyb3dzZXJDb21tYW5kPihcbiAgICAgIGAvYXBpL3YxL2Jyb3dzZXItc2Vzc2lvbnMvJHtpZGVudGlmaWVyKGlkKX0vbmF2aWdhdGVgLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgdXJsIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIHByZXBhcmVCcm93c2VyRm9ybShpZDogc3RyaW5nLCB1cmw6IHN0cmluZywgZmllbGRzOiBCcm93c2VyRm9ybUZpZWxkW10pIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248QnJvd3NlckNvbW1hbmQ+KFxuICAgICAgYC9hcGkvdjEvYnJvd3Nlci1zZXNzaW9ucy8ke2lkZW50aWZpZXIoaWQpfS9wcmVwYXJlLWZvcm1gLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgdXJsLCBmaWVsZHMgfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgcmVxdWVzdEJyb3dzZXJUYWtlb3ZlcihcbiAgICBpZDogc3RyaW5nLFxuICAgIHJlYXNvbjogXCJsb2dpblwiIHwgXCJtZmFcIiB8IFwiY2FwdGNoYVwiIHwgXCJ3ZWJhdXRoblwiIHwgXCJzZW5zaXRpdmVfaW5wdXRcIixcbiAgKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEJyb3dzZXJTZXNzaW9uPihcbiAgICAgIGAvYXBpL3YxL2Jyb3dzZXItc2Vzc2lvbnMvJHtpZGVudGlmaWVyKGlkKX0vdGFrZW92ZXJgLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgcmVhc29uIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIHByZXBhcmVCcm93c2VyVGFrZW92ZXJJbnB1dChcbiAgICBpZDogc3RyaW5nLFxuICAgIGlucHV0OiB7XG4gICAgICBieTogXCJsYWJlbFwiIHwgXCJuYW1lXCI7XG4gICAgICBmaWVsZDogc3RyaW5nO1xuICAgICAgdmFsdWU6IHN0cmluZztcbiAgICAgIHN1Ym1pdDogYm9vbGVhbjtcbiAgICB9LFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248QnJvd3NlckNvbW1hbmQ+KFxuICAgICAgYC9hcGkvdjEvYnJvd3Nlci1zZXNzaW9ucy8ke2lkZW50aWZpZXIoaWQpfS90YWtlb3Zlci1pbnB1dGAsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoaW5wdXQpLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIHJlcXVlc3RCcm93c2VyVGFrZW92ZXJGcmFtZShpZDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEJyb3dzZXJDb21tYW5kPihcbiAgICAgIGAvYXBpL3YxL2Jyb3dzZXItc2Vzc2lvbnMvJHtpZGVudGlmaWVyKGlkKX0vdGFrZW92ZXItZnJhbWVgLFxuICAgICAgeyBtZXRob2Q6IFwiUE9TVFwiIH0sXG4gICAgKTtcbiAgfSxcblxuICBicm93c2VyVGFrZW92ZXJGcmFtZShpZDogc3RyaW5nLCBzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV1cbiAgICAgIC5yZXNwb25zZShgL2FwaS92MS9icm93c2VyLXNlc3Npb25zLyR7aWRlbnRpZmllcihpZCl9L3Rha2VvdmVyLWZyYW1lYCwge1xuICAgICAgICBzaWduYWwsXG4gICAgICB9KVxuICAgICAgLnRoZW4oKHJlc3BvbnNlKSA9PiByZXNwb25zZS5ibG9iKCkpO1xuICB9LFxuXG4gIGludGVyYWN0QnJvd3NlclRha2VvdmVyKFxuICAgIGlkOiBzdHJpbmcsXG4gICAgaW5wdXQ6IHtcbiAgICAgIGZyYW1lX3ZlcnNpb246IG51bWJlcjtcbiAgICAgIGtpbmQ6IFwiY2xpY2tcIiB8IFwia2V5XCI7XG4gICAgICB4PzogbnVtYmVyO1xuICAgICAgeT86IG51bWJlcjtcbiAgICAgIGtleT86XG4gICAgICAgIFwiVGFiXCIgfCBcIkVzY2FwZVwiIHwgXCJBcnJvd1VwXCIgfCBcIkFycm93RG93blwiIHwgXCJBcnJvd0xlZnRcIiB8IFwiQXJyb3dSaWdodFwiO1xuICAgIH0sXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxCcm93c2VyQ29tbWFuZD4oXG4gICAgICBgL2FwaS92MS9icm93c2VyLXNlc3Npb25zLyR7aWRlbnRpZmllcihpZCl9L3Rha2VvdmVyLWludGVyYWN0aW9uYCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeShpbnB1dCksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgcmVzdW1lQnJvd3NlcihpZDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEJyb3dzZXJTZXNzaW9uPihcbiAgICAgIGAvYXBpL3YxL2Jyb3dzZXItc2Vzc2lvbnMvJHtpZGVudGlmaWVyKGlkKX0vcmVzdW1lYCxcbiAgICAgIHsgbWV0aG9kOiBcIlBPU1RcIiB9LFxuICAgICk7XG4gIH0sXG5cbiAgY2FuY2VsQnJvd3NlcihpZDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEJyb3dzZXJTZXNzaW9uPihcbiAgICAgIGAvYXBpL3YxL2Jyb3dzZXItc2Vzc2lvbnMvJHtpZGVudGlmaWVyKGlkKX1gLFxuICAgICAgeyBtZXRob2Q6IFwiREVMRVRFXCIgfSxcbiAgICApO1xuICB9LFxufSBzYXRpc2ZpZXMgVGhpc1R5cGU8RW5kcG9pbnRDb250ZXh0PjtcbiIsICJpbXBvcnQgeyB0cmFuc3BvcnRLZXksIHR5cGUgRW5kcG9pbnRDb250ZXh0IH0gZnJvbSBcIi4uL3RyYW5zcG9ydFwiO1xuaW1wb3J0IHsgaWRlbnRpZmllciB9IGZyb20gXCIuLi92YWxpZGF0aW9uXCI7XG5pbXBvcnQgdHlwZSB7XG4gIFNhbmRib3hQdXJwb3NlLFxuICBTYW5kYm94RXhlY3V0aW9uLFxuICBTYW5kYm94U2Vzc2lvbixcbiAgU2FuZGJveFByZXZpZXcsXG59IGZyb20gXCIuLi9hZ2VudC10eXBlc1wiO1xuXG5leHBvcnQgY29uc3Qgc2FuZGJveEVuZHBvaW50cyA9IHtcbiAgc2FuZGJveFNlc3Npb25zKHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIGVuYWJsZWQ6IGJvb2xlYW47XG4gICAgICBzZXNzaW9uczogU2FuZGJveFNlc3Npb25bXTtcbiAgICB9PihcIi9hcGkvdjEvc2FuZGJveC1zZXNzaW9uc1wiLCB7IHNpZ25hbCB9KTtcbiAgfSxcblxuICBzYW5kYm94U2Vzc2lvbihpZDogc3RyaW5nLCBzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxTYW5kYm94U2Vzc2lvbj4oXG4gICAgICBgL2FwaS92MS9zYW5kYm94LXNlc3Npb25zLyR7aWRlbnRpZmllcihpZCl9YCxcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBjcmVhdGVTYW5kYm94U2Vzc2lvbihwdXJwb3NlOiBTYW5kYm94UHVycG9zZSwga2V5OiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248U2FuZGJveFNlc3Npb24+KFwiL2FwaS92MS9zYW5kYm94LXNlc3Npb25zXCIsIHtcbiAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiLCBcIklkZW1wb3RlbmN5LUtleVwiOiBrZXkgfSxcbiAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgcHVycG9zZSwgcnVudGltZTogXCJweXRob24zMTFcIiB9KSxcbiAgICB9KTtcbiAgfSxcblxuICBzYW5kYm94RXhlY3V0aW9ucyhpZDogc3RyaW5nLCBzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7IGV4ZWN1dGlvbnM6IFNhbmRib3hFeGVjdXRpb25bXSB9PihcbiAgICAgIGAvYXBpL3YxL3NhbmRib3gtc2Vzc2lvbnMvJHtpZGVudGlmaWVyKGlkKX0vZXhlY3V0aW9uc2AsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gIH0sXG5cbiAgcnVuU2FuZGJveChpZDogc3RyaW5nLCBzb3VyY2U6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxTYW5kYm94RXhlY3V0aW9uPihcbiAgICAgIGAvYXBpL3YxL3NhbmRib3gtc2Vzc2lvbnMvJHtpZGVudGlmaWVyKGlkKX0vZXhlY3V0aW9uc2AsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBzb3VyY2UgfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgY2FuY2VsU2FuZGJveChpZDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPFNhbmRib3hTZXNzaW9uPihcbiAgICAgIGAvYXBpL3YxL3NhbmRib3gtc2Vzc2lvbnMvJHtpZGVudGlmaWVyKGlkKX1gLFxuICAgICAgeyBtZXRob2Q6IFwiREVMRVRFXCIgfSxcbiAgICApO1xuICB9LFxuXG4gIHNhbmRib3hQcmV2aWV3KGlkOiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248U2FuZGJveFByZXZpZXc+KFxuICAgICAgYC9hcGkvdjEvc2FuZGJveC1hcnRpZmFjdHMvJHtpZGVudGlmaWVyKGlkKX0vcHJldmlldy11cmxgLFxuICAgICk7XG4gIH0sXG59IHNhdGlzZmllcyBUaGlzVHlwZTxFbmRwb2ludENvbnRleHQ+O1xuIiwgImltcG9ydCB7IHRyYW5zcG9ydEtleSwgdHlwZSBFbmRwb2ludENvbnRleHQgfSBmcm9tIFwiLi4vdHJhbnNwb3J0XCI7XG5pbXBvcnQgeyBpZGVudGlmaWVyIH0gZnJvbSBcIi4uL3ZhbGlkYXRpb25cIjtcbmltcG9ydCB0eXBlIHsgQXJ0aWZhY3QsIEFjdGlvblJlY2lwaWVudCwgQWN0aW9uSW5wdXQgfSBmcm9tIFwiLi4vd29yay10eXBlc1wiO1xuaW1wb3J0IHR5cGUgeyBFeHRlcm5hbEFjdGlvbiB9IGZyb20gXCIuLi9hZ2VudC10eXBlc1wiO1xuXG5leHBvcnQgY29uc3QgYWN0aW9uc0VuZHBvaW50cyA9IHtcbiAgYWN0aW9uUmVjaXBpZW50cyhzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICBlbmFibGVkOiBib29sZWFuO1xuICAgICAgcmVjaXBpZW50czogQWN0aW9uUmVjaXBpZW50W107XG4gICAgfT4oXCIvYXBpL3YxL2FjdGlvbi1yZWNpcGllbnRzXCIsIHsgc2lnbmFsIH0pO1xuICB9LFxuXG4gIGNyZWF0ZUFjdGlvblJlY2lwaWVudChuYW1lOiBzdHJpbmcsIGVtYWlsOiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248QWN0aW9uUmVjaXBpZW50PihcbiAgICAgIFwiL2FwaS92MS9hY3Rpb24tcmVjaXBpZW50c1wiLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgbmFtZSwgZW1haWwgfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgdXBkYXRlQWN0aW9uUmVjaXBpZW50KGlkOiBzdHJpbmcsIG5hbWU6IHN0cmluZywgZW1haWw6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxBY3Rpb25SZWNpcGllbnQ+KFxuICAgICAgYC9hcGkvdjEvYWN0aW9uLXJlY2lwaWVudHMvJHtpZGVudGlmaWVyKGlkKX1gLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUFVUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBuYW1lLCBlbWFpbCB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICBkZWxldGVBY3Rpb25SZWNpcGllbnQoaWQ6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7IGRlbGV0ZWQ6IGJvb2xlYW47IGlkOiBzdHJpbmcgfT4oXG4gICAgICBgL2FwaS92MS9hY3Rpb24tcmVjaXBpZW50cy8ke2lkZW50aWZpZXIoaWQpfWAsXG4gICAgICB7IG1ldGhvZDogXCJERUxFVEVcIiB9LFxuICAgICk7XG4gIH0sXG5cbiAgYWN0aW9uQXJ0aWZhY3RzKHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIGF0dGFjaG1lbnRzX2VuYWJsZWQ6IGJvb2xlYW47XG4gICAgICBkb2N1bWVudF9zaGFyaW5nX2VuYWJsZWQ6IGJvb2xlYW47XG4gICAgICBhcnRpZmFjdHM6IEFydGlmYWN0W107XG4gICAgfT4oXCIvYXBpL3YxL2FydGlmYWN0c1wiLCB7IHNpZ25hbCB9KTtcbiAgfSxcblxuICBhY3Rpb25zKHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHsgYWN0aW9uczogRXh0ZXJuYWxBY3Rpb25bXSB9PihcbiAgICAgIFwiL2FwaS92MS9hY3Rpb25zXCIsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gIH0sXG5cbiAgYWN0aW9uKGlkOiBzdHJpbmcsIHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEV4dGVybmFsQWN0aW9uPihcbiAgICAgIGAvYXBpL3YxL2FjdGlvbnMvJHtpZGVudGlmaWVyKGlkKX1gLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICApO1xuICB9LFxuXG4gIHByZXBhcmVBY3Rpb24oaW5wdXQ6IEFjdGlvbklucHV0LCBrZXk6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxFeHRlcm5hbEFjdGlvbj4oXCIvYXBpL3YxL2FjdGlvbnNcIiwge1xuICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsIFwiSWRlbXBvdGVuY3ktS2V5XCI6IGtleSB9LFxuICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoaW5wdXQpLFxuICAgIH0pO1xuICB9LFxuXG4gIGFwcHJvdmVBY3Rpb24oYWN0aW9uOiBFeHRlcm5hbEFjdGlvbikge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxFeHRlcm5hbEFjdGlvbj4oXG4gICAgICBgL2FwaS92MS9hY3Rpb25zLyR7aWRlbnRpZmllcihhY3Rpb24uaWQpfS9hcHByb3ZlYCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IHByZXZpZXdfaGFzaDogYWN0aW9uLnByZXZpZXdfaGFzaCB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICBjYW5jZWxBY3Rpb24oaWQ6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxFeHRlcm5hbEFjdGlvbj4oXG4gICAgICBgL2FwaS92MS9hY3Rpb25zLyR7aWRlbnRpZmllcihpZCl9L2NhbmNlbGAsXG4gICAgICB7IG1ldGhvZDogXCJQT1NUXCIgfSxcbiAgICApO1xuICB9LFxuXG4gIHJlY29uY2lsZUFjdGlvbihpZDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XVxuICAgICAgLnJlc3BvbnNlKFxuICAgICAgICBgL2FwaS92MS9hY3Rpb25zLyR7aWRlbnRpZmllcihpZCl9L3JlY29uY2lsZWAsXG4gICAgICAgIHsgbWV0aG9kOiBcIlBPU1RcIiB9LFxuICAgICAgICA2NTAwMCxcbiAgICAgIClcbiAgICAgIC50aGVuKChyZXNwb25zZSkgPT4gcmVzcG9uc2UuanNvbigpIGFzIFByb21pc2U8RXh0ZXJuYWxBY3Rpb24+KTtcbiAgfSxcbn0gc2F0aXNmaWVzIFRoaXNUeXBlPEVuZHBvaW50Q29udGV4dD47XG4iLCAiaW1wb3J0IHsgdHJhbnNwb3J0S2V5LCB0eXBlIEVuZHBvaW50Q29udGV4dCB9IGZyb20gXCIuLi90cmFuc3BvcnRcIjtcbmltcG9ydCB7IGlkZW50aWZpZXIsIGRpZ2VzdElkZW50aWZpZXIgfSBmcm9tIFwiLi4vdmFsaWRhdGlvblwiO1xuaW1wb3J0IHR5cGUgeyBFeHRlcm5hbEFjdGlvbiB9IGZyb20gXCIuLi9hZ2VudC10eXBlc1wiO1xuaW1wb3J0IHR5cGUge1xuICBUcmFuc2FjdGlvblJlY29yZCxcbiAgVHJhbnNhY3Rpb25UZXJtc1NuYXBzaG90LFxuICBUcmFuc2FjdGlvblN1cmZhY2UsXG4gIFRyYW5zYWN0aW9uRXhlY3V0aW9uTGluayxcbiAgVHJhbnNhY3Rpb25SZWNvbmNpbGlhdGlvbkV2aWRlbmNlLFxuICBUcmFuc2FjdGlvbkV4ZWN1dGlvblN1cmZhY2UsXG4gIFRyYW5zYWN0aW9uQ3JlYXRlLFxuICBUcmFuc2FjdGlvblRlcm1zSW5wdXQsXG4gIFJlc3RhdXJhbnRSZXNlcnZhdGlvblJlcXVlc3QsXG4gIFJlc3RhdXJhbnRSZXNlcnZhdGlvblN1cmZhY2UsXG59IGZyb20gXCIuLi90cmFuc2FjdGlvbi10eXBlc1wiO1xuXG5leHBvcnQgY29uc3QgdHJhbnNhY3Rpb25zRW5kcG9pbnRzID0ge1xuICBjcmVhdGVSZXN0YXVyYW50UmVzZXJ2YXRpb24oXG4gICAgaW5wdXQ6IFJlc3RhdXJhbnRSZXNlcnZhdGlvblJlcXVlc3QsXG4gICAga2V5OiBzdHJpbmcsXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxSZXN0YXVyYW50UmVzZXJ2YXRpb25TdXJmYWNlPihcbiAgICAgIFwiL2FwaS92MS9yZXN0YXVyYW50LXJlc2VydmF0aW9uc1wiLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiLCBcIklkZW1wb3RlbmN5LUtleVwiOiBrZXkgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoaW5wdXQpLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIHJlc3RhdXJhbnRSZXNlcnZhdGlvbihpZDogc3RyaW5nLCBzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxSZXN0YXVyYW50UmVzZXJ2YXRpb25TdXJmYWNlPihcbiAgICAgIGAvYXBpL3YxL3Jlc3RhdXJhbnQtcmVzZXJ2YXRpb25zLyR7aWRlbnRpZmllcihpZCl9YCxcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBwcmVwYXJlUmVzdGF1cmFudFJlc2VydmF0aW9uQWN0aW9uKFxuICAgIGlkOiBzdHJpbmcsXG4gICAgcmV2aXNpb246IG51bWJlcixcbiAgICB0ZXJtc1NoYTI1Njogc3RyaW5nLFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgdHJhbnNhY3Rpb246IFRyYW5zYWN0aW9uUmVjb3JkO1xuICAgICAgcmVzZXJ2YXRpb246IFJlc3RhdXJhbnRSZXNlcnZhdGlvblN1cmZhY2VbXCJyZXNlcnZhdGlvblwiXTtcbiAgICAgIGFjdGlvbjogRXh0ZXJuYWxBY3Rpb247XG4gICAgICBsaW5rOiBUcmFuc2FjdGlvbkV4ZWN1dGlvbkxpbms7XG4gICAgfT4oYC9hcGkvdjEvcmVzdGF1cmFudC1yZXNlcnZhdGlvbnMvJHtpZGVudGlmaWVyKGlkKX0vcHJlcGFyZS1hY3Rpb25gLCB7XG4gICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICBleHBlY3RlZF9yZXZpc2lvbjogcmV2aXNpb24sXG4gICAgICAgIHRlcm1zX3NoYTI1NjogZGlnZXN0SWRlbnRpZmllcih0ZXJtc1NoYTI1NiksXG4gICAgICB9KSxcbiAgICB9KTtcbiAgfSxcblxuICB0cmFuc2FjdGlvbnMoc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgZW5hYmxlZDogYm9vbGVhbjtcbiAgICAgIGV4ZWN1dGlvbl9hdmFpbGFibGU/OiBib29sZWFuO1xuICAgICAgdHJhbnNhY3Rpb25zOiBUcmFuc2FjdGlvblJlY29yZFtdO1xuICAgIH0+KFwiL2FwaS92MS90cmFuc2FjdGlvbnNcIiwgeyBzaWduYWwgfSk7XG4gIH0sXG5cbiAgdHJhbnNhY3Rpb24oaWQ6IHN0cmluZywgc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248VHJhbnNhY3Rpb25TdXJmYWNlPihcbiAgICAgIGAvYXBpL3YxL3RyYW5zYWN0aW9ucy8ke2lkZW50aWZpZXIoaWQpfWAsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gIH0sXG5cbiAgY3JlYXRlVHJhbnNhY3Rpb24oaW5wdXQ6IFRyYW5zYWN0aW9uQ3JlYXRlLCBrZXk6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxUcmFuc2FjdGlvblJlY29yZD4oXCIvYXBpL3YxL3RyYW5zYWN0aW9uc1wiLCB7XG4gICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiwgXCJJZGVtcG90ZW5jeS1LZXlcIjoga2V5IH0sXG4gICAgICBib2R5OiBKU09OLnN0cmluZ2lmeShpbnB1dCksXG4gICAgfSk7XG4gIH0sXG5cbiAgcmVwbGFjZVRyYW5zYWN0aW9uVGVybXMoXG4gICAgaWQ6IHN0cmluZyxcbiAgICByZXZpc2lvbjogbnVtYmVyLFxuICAgIGlucHV0OiBUcmFuc2FjdGlvblRlcm1zSW5wdXQsXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICB0cmFuc2FjdGlvbjogVHJhbnNhY3Rpb25SZWNvcmQ7XG4gICAgICB0ZXJtczogVHJhbnNhY3Rpb25UZXJtc1NuYXBzaG90O1xuICAgIH0+KGAvYXBpL3YxL3RyYW5zYWN0aW9ucy8ke2lkZW50aWZpZXIoaWQpfS90ZXJtc2AsIHtcbiAgICAgIG1ldGhvZDogXCJQVVRcIixcbiAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgZXhwZWN0ZWRfcmV2aXNpb246IHJldmlzaW9uLCAuLi5pbnB1dCB9KSxcbiAgICB9KTtcbiAgfSxcblxuICBzdGFydFRyYW5zYWN0aW9uUmV2aWV3KGlkOiBzdHJpbmcsIHJldmlzaW9uOiBudW1iZXIpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248VHJhbnNhY3Rpb25SZWNvcmQ+KFxuICAgICAgYC9hcGkvdjEvdHJhbnNhY3Rpb25zLyR7aWRlbnRpZmllcihpZCl9L3Jldmlld2AsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBleHBlY3RlZF9yZXZpc2lvbjogcmV2aXNpb24gfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgY29uZmlybVRyYW5zYWN0aW9uUmV2aWV3KGlkOiBzdHJpbmcsIHJldmlzaW9uOiBudW1iZXIsIHRlcm1zU2hhMjU2OiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgdHJhbnNhY3Rpb246IFRyYW5zYWN0aW9uUmVjb3JkO1xuICAgICAgcmV2aWV3X2JpbmRpbmc6IHtcbiAgICAgICAgdHJhbnNhY3Rpb25faWQ6IHN0cmluZztcbiAgICAgICAgdHJhbnNhY3Rpb25fcmV2aXNpb246IG51bWJlcjtcbiAgICAgICAgdGVybXNfcmV2aXNpb246IG51bWJlcjtcbiAgICAgICAgdGVybXNfc2hhMjU2OiBzdHJpbmc7XG4gICAgICAgIGN1cnJlbmN5OiBzdHJpbmc7XG4gICAgICAgIHRvdGFsX21pbm9yOiBudW1iZXI7XG4gICAgICAgIHByb3ZpZGVyX3F1b3RlX2lkOiBzdHJpbmcgfCBudWxsO1xuICAgICAgICBxdW90ZWRfYXQ6IHN0cmluZztcbiAgICAgICAgcXVvdGVfZXhwaXJlc19hdDogc3RyaW5nO1xuICAgICAgfTtcbiAgICAgIGV4ZWN1dGlvbjogeyBhdmFpbGFibGU6IGZhbHNlOyBib3VuZGFyeTogXCJleHRlcm5hbF9hY3Rpb25fb25seVwiIH07XG4gICAgfT4oYC9hcGkvdjEvdHJhbnNhY3Rpb25zLyR7aWRlbnRpZmllcihpZCl9L3Jldmlldy9jb25maXJtYCwge1xuICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHtcbiAgICAgICAgZXhwZWN0ZWRfcmV2aXNpb246IHJldmlzaW9uLFxuICAgICAgICB0ZXJtc19zaGEyNTY6IGRpZ2VzdElkZW50aWZpZXIodGVybXNTaGEyNTYpLFxuICAgICAgfSksXG4gICAgfSk7XG4gIH0sXG5cbiAgY2FuY2VsVHJhbnNhY3Rpb24oaWQ6IHN0cmluZywgcmV2aXNpb246IG51bWJlcikge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxUcmFuc2FjdGlvblJlY29yZD4oXG4gICAgICBgL2FwaS92MS90cmFuc2FjdGlvbnMvJHtpZGVudGlmaWVyKGlkKX0vY2FuY2VsYCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IGV4cGVjdGVkX3JldmlzaW9uOiByZXZpc2lvbiB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICB0cmFuc2FjdGlvbkV4ZWN1dGlvbihpZDogc3RyaW5nLCBzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxUcmFuc2FjdGlvbkV4ZWN1dGlvblN1cmZhY2U+KFxuICAgICAgYC9hcGkvdjEvdHJhbnNhY3Rpb25zLyR7aWRlbnRpZmllcihpZCl9L2V4ZWN1dGlvbmAsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gIH0sXG5cbiAgc3luY1RyYW5zYWN0aW9uRXhlY3V0aW9uKGlkOiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgdHJhbnNhY3Rpb246IFRyYW5zYWN0aW9uUmVjb3JkO1xuICAgICAgbGluazogVHJhbnNhY3Rpb25FeGVjdXRpb25MaW5rO1xuICAgICAgZXZpZGVuY2U6IFRyYW5zYWN0aW9uUmVjb25jaWxpYXRpb25FdmlkZW5jZTtcbiAgICB9PihgL2FwaS92MS90cmFuc2FjdGlvbnMvJHtpZGVudGlmaWVyKGlkKX0vZXhlY3V0aW9uL3N5bmNgLCB7XG4gICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgIH0pO1xuICB9LFxuXG4gIHJlY29uY2lsZVRyYW5zYWN0aW9uKGlkOiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldXG4gICAgICAucmVzcG9uc2UoXG4gICAgICAgIGAvYXBpL3YxL3RyYW5zYWN0aW9ucy8ke2lkZW50aWZpZXIoaWQpfS9yZWNvbmNpbGVgLFxuICAgICAgICB7IG1ldGhvZDogXCJQT1NUXCIgfSxcbiAgICAgICAgNjUwMDAsXG4gICAgICApXG4gICAgICAudGhlbihcbiAgICAgICAgKHJlc3BvbnNlKSA9PlxuICAgICAgICAgIHJlc3BvbnNlLmpzb24oKSBhcyBQcm9taXNlPHtcbiAgICAgICAgICAgIHRyYW5zYWN0aW9uOiBUcmFuc2FjdGlvblJlY29yZDtcbiAgICAgICAgICAgIGxpbms6IFRyYW5zYWN0aW9uRXhlY3V0aW9uTGluaztcbiAgICAgICAgICAgIGV2aWRlbmNlOiBUcmFuc2FjdGlvblJlY29uY2lsaWF0aW9uRXZpZGVuY2U7XG4gICAgICAgICAgfT4sXG4gICAgICApO1xuICB9LFxufSBzYXRpc2ZpZXMgVGhpc1R5cGU8RW5kcG9pbnRDb250ZXh0PjtcbiIsICJpbXBvcnQgeyB0cmFuc3BvcnRLZXksIHR5cGUgRW5kcG9pbnRDb250ZXh0IH0gZnJvbSBcIi4uL3RyYW5zcG9ydFwiO1xuaW1wb3J0IHsgaWRlbnRpZmllciB9IGZyb20gXCIuLi92YWxpZGF0aW9uXCI7XG5pbXBvcnQgdHlwZSB7IEV4dGVybmFsQWN0aW9uIH0gZnJvbSBcIi4uL2FnZW50LXR5cGVzXCI7XG5pbXBvcnQgdHlwZSB7XG4gIE5lZ290aWF0aW9uTGltaXQsXG4gIE5lZ290aWF0aW9uT2ZmZXJUZXJtLFxuICBOZWdvdGlhdGlvbk9mZmVyLFxuICBOZWdvdGlhdGlvblByb3Bvc2FsLFxuICBOZWdvdGlhdGlvbkNhc2UsXG4gIE5lZ290aWF0aW9uQ2FzZUNyZWF0ZSxcbn0gZnJvbSBcIi4uL3RyYW5zYWN0aW9uLXR5cGVzXCI7XG5cbmV4cG9ydCBjb25zdCBuZWdvdGlhdGlvbnNFbmRwb2ludHMgPSB7XG4gIG5lZ290aWF0aW9ucyhzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICBlbmFibGVkOiBib29sZWFuO1xuICAgICAgcHJvcG9zYWxzX2VuYWJsZWQ/OiBib29sZWFuO1xuICAgICAgcHJvcG9zYWxfcHJvbW90aW9uX2VuYWJsZWQ/OiBib29sZWFuO1xuICAgICAgY2FzZXM6IE5lZ290aWF0aW9uQ2FzZVtdO1xuICAgIH0+KFwiL2FwaS92MS9uZWdvdGlhdGlvbnNcIiwgeyBzaWduYWwgfSk7XG4gIH0sXG5cbiAgbmVnb3RpYXRpb24oaWQ6IHN0cmluZywgc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248TmVnb3RpYXRpb25DYXNlPihcbiAgICAgIGAvYXBpL3YxL25lZ290aWF0aW9ucy8ke2lkZW50aWZpZXIoaWQpfWAsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gIH0sXG5cbiAgY3JlYXRlTmVnb3RpYXRpb24oaW5wdXQ6IE5lZ290aWF0aW9uQ2FzZUNyZWF0ZSwga2V5OiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248TmVnb3RpYXRpb25DYXNlPihcIi9hcGkvdjEvbmVnb3RpYXRpb25zXCIsIHtcbiAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiLCBcIklkZW1wb3RlbmN5LUtleVwiOiBrZXkgfSxcbiAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KGlucHV0KSxcbiAgICB9KTtcbiAgfSxcblxuICB1cGRhdGVOZWdvdGlhdGlvbihcbiAgICBpZDogc3RyaW5nLFxuICAgIHJldmlzaW9uOiBudW1iZXIsXG4gICAgaW5wdXQ6IHtcbiAgICAgIHN1YmplY3Q/OiBzdHJpbmc7XG4gICAgICBvYmplY3RpdmU/OiBzdHJpbmc7XG4gICAgICBsaW1pdHM/OiBOZWdvdGlhdGlvbkxpbWl0W107XG4gICAgfSxcbiAgKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPE5lZ290aWF0aW9uQ2FzZT4oXG4gICAgICBgL2FwaS92MS9uZWdvdGlhdGlvbnMvJHtpZGVudGlmaWVyKGlkKX1gLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUEFUQ0hcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IGV4cGVjdGVkX3JldmlzaW9uOiByZXZpc2lvbiwgLi4uaW5wdXQgfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgdHJhbnNpdGlvbk5lZ290aWF0aW9uKFxuICAgIGlkOiBzdHJpbmcsXG4gICAgcmV2aXNpb246IG51bWJlcixcbiAgICBzdGF0ZTogXCJhY3RpdmVcIiB8IFwicGF1c2VkXCIgfCBcImNsb3NlZFwiIHwgXCJjYW5jZWxsZWRcIixcbiAgKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPE5lZ290aWF0aW9uQ2FzZT4oXG4gICAgICBgL2FwaS92MS9uZWdvdGlhdGlvbnMvJHtpZGVudGlmaWVyKGlkKX0vdHJhbnNpdGlvbmAsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBleHBlY3RlZF9yZXZpc2lvbjogcmV2aXNpb24sIHN0YXRlIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIGFwcGVuZE5lZ290aWF0aW9uT2ZmZXIoXG4gICAgaWQ6IHN0cmluZyxcbiAgICBpbnB1dDoge1xuICAgICAgZGlyZWN0aW9uOiBcIm91cnNcIiB8IFwidGhlaXJzXCI7XG4gICAgICBraW5kOiBcInByb3Bvc2FsXCIgfCBcImNvdW50ZXJvZmZlclwiIHwgXCJjb21taXRtZW50XCIgfCBcInJlc3BvbnNlXCI7XG4gICAgICBzdW1tYXJ5OiBzdHJpbmc7XG4gICAgICB0ZXJtczogTmVnb3RpYXRpb25PZmZlclRlcm1bXTtcbiAgICAgIGV4dGVybmFsX2FjdGlvbl9pZD86IHN0cmluZyB8IG51bGw7XG4gICAgICBvY2N1cnJlZF9hdDogc3RyaW5nO1xuICAgIH0sXG4gICAga2V5OiBzdHJpbmcsXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxOZWdvdGlhdGlvbk9mZmVyPihcbiAgICAgIGAvYXBpL3YxL25lZ290aWF0aW9ucy8ke2lkZW50aWZpZXIoaWQpfS9vZmZlcnNgLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiLCBcIklkZW1wb3RlbmN5LUtleVwiOiBrZXkgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoaW5wdXQpLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIGdlbmVyYXRlTmVnb3RpYXRpb25Qcm9wb3NhbChcbiAgICBpZDogc3RyaW5nLFxuICAgIHJldmlzaW9uOiBudW1iZXIsXG4gICAga2luZDogXCJwcm9wb3NhbFwiIHwgXCJjb3VudGVyb2ZmZXJcIiB8IFwicmVzcG9uc2VcIixcbiAgICBvdXRwdXRMYW5ndWFnZTogc3RyaW5nLFxuICAgIGtleTogc3RyaW5nLFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248TmVnb3RpYXRpb25Qcm9wb3NhbD4oXG4gICAgICBgL2FwaS92MS9uZWdvdGlhdGlvbnMvJHtpZGVudGlmaWVyKGlkKX0vcHJvcG9zYWxzYCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiwgXCJJZGVtcG90ZW5jeS1LZXlcIjoga2V5IH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHtcbiAgICAgICAgICBleHBlY3RlZF9yZXZpc2lvbjogcmV2aXNpb24sXG4gICAgICAgICAga2luZCxcbiAgICAgICAgICBvdXRwdXRfbGFuZ3VhZ2U6IG91dHB1dExhbmd1YWdlLFxuICAgICAgICB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICBkaXNtaXNzTmVnb3RpYXRpb25Qcm9wb3NhbChjYXNlSWQ6IHN0cmluZywgcHJvcG9zYWw6IE5lZ290aWF0aW9uUHJvcG9zYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248TmVnb3RpYXRpb25Qcm9wb3NhbD4oXG4gICAgICBgL2FwaS92MS9uZWdvdGlhdGlvbnMvJHtpZGVudGlmaWVyKGNhc2VJZCl9L3Byb3Bvc2Fscy8ke2lkZW50aWZpZXIocHJvcG9zYWwuaWQpfS9kaXNtaXNzYCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IHByb3Bvc2FsX2hhc2g6IHByb3Bvc2FsLnByb3Bvc2FsX2hhc2ggfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgcHJvbW90ZU5lZ290aWF0aW9uUHJvcG9zYWwoY2FzZUlkOiBzdHJpbmcsIHByb3Bvc2FsOiBOZWdvdGlhdGlvblByb3Bvc2FsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEV4dGVybmFsQWN0aW9uPihcbiAgICAgIGAvYXBpL3YxL25lZ290aWF0aW9ucy8ke2lkZW50aWZpZXIoY2FzZUlkKX0vcHJvcG9zYWxzLyR7aWRlbnRpZmllcihwcm9wb3NhbC5pZCl9L3Byb21vdGVgLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgcHJvcG9zYWxfaGFzaDogcHJvcG9zYWwucHJvcG9zYWxfaGFzaCB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICByZWNvcmRDb25maXJtZWROZWdvdGlhdGlvblNlbmQoXG4gICAgY2FzZUlkOiBzdHJpbmcsXG4gICAgcHJvcG9zYWw6IE5lZ290aWF0aW9uUHJvcG9zYWwsXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxOZWdvdGlhdGlvbk9mZmVyPihcbiAgICAgIGAvYXBpL3YxL25lZ290aWF0aW9ucy8ke2lkZW50aWZpZXIoY2FzZUlkKX0vcHJvcG9zYWxzLyR7aWRlbnRpZmllcihwcm9wb3NhbC5pZCl9L3JlY29yZC1jb25maXJtZWQtc2VuZGAsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBwcm9wb3NhbF9oYXNoOiBwcm9wb3NhbC5wcm9wb3NhbF9oYXNoIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxufSBzYXRpc2ZpZXMgVGhpc1R5cGU8RW5kcG9pbnRDb250ZXh0PjtcbiIsICJpbXBvcnQgeyB0cmFuc3BvcnRLZXksIHR5cGUgRW5kcG9pbnRDb250ZXh0IH0gZnJvbSBcIi4uL3RyYW5zcG9ydFwiO1xuaW1wb3J0IHsgaWRlbnRpZmllciwgZGlnZXN0SWRlbnRpZmllciB9IGZyb20gXCIuLi92YWxpZGF0aW9uXCI7XG5pbXBvcnQgdHlwZSB7XG4gIFBlcnNvbmFsR29hbCxcbiAgUGVyc29uYWxHb2FsQ3JlYXRlLFxuICBQZXJzb25hbFN1Z2dlc3Rpb25QcmVmZXJlbmNlcyxcbiAgUGVyc29uYWxTdWdnZXN0aW9uLFxuICBBZ2VudFJ1bixcbn0gZnJvbSBcIi4uL2FnZW50LXR5cGVzXCI7XG5cbmV4cG9ydCBjb25zdCBnb2Fsc0VuZHBvaW50cyA9IHtcbiAgZ29hbHMoc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248eyBlbmFibGVkOiBib29sZWFuOyBnb2FsczogUGVyc29uYWxHb2FsW10gfT4oXG4gICAgICBcIi9hcGkvdjEvZ29hbHNcIixcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBwZXJzb25hbFN1Z2dlc3Rpb25QcmVmZXJlbmNlcyhzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxQZXJzb25hbFN1Z2dlc3Rpb25QcmVmZXJlbmNlcz4oXG4gICAgICBcIi9hcGkvdjEvcGVyc29uYWwtc3VnZ2VzdGlvbi1wcmVmZXJlbmNlc1wiLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICApO1xuICB9LFxuXG4gIHNhdmVQZXJzb25hbFN1Z2dlc3Rpb25QcmVmZXJlbmNlcyhcbiAgICBlbmFibGVkOiBib29sZWFuLFxuICAgIGRlbGl2ZXJ5RW5hYmxlZCA9IGZhbHNlLFxuICAgIGV2ZW50RGVsaXZlcnlFbmFibGVkID0gZmFsc2UsXG4gICAgZXZlbnRUaW1lem9uZSA9IFwiVVRDXCIsXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxQZXJzb25hbFN1Z2dlc3Rpb25QcmVmZXJlbmNlcz4oXG4gICAgICBcIi9hcGkvdjEvcGVyc29uYWwtc3VnZ2VzdGlvbi1wcmVmZXJlbmNlc1wiLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUFVUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgIGVuYWJsZWQsXG4gICAgICAgICAgZGVsaXZlcnlfZW5hYmxlZDogZGVsaXZlcnlFbmFibGVkLFxuICAgICAgICAgIGV2ZW50X2RlbGl2ZXJ5X2VuYWJsZWQ6IGV2ZW50RGVsaXZlcnlFbmFibGVkLFxuICAgICAgICAgIGV2ZW50X3RpbWV6b25lOiBldmVudFRpbWV6b25lLFxuICAgICAgICB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICBwZXJzb25hbFN1Z2dlc3Rpb25zKHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIGF2YWlsYWJsZTogYm9vbGVhbjtcbiAgICAgIGVuYWJsZWQ6IGJvb2xlYW47XG4gICAgICBzdWdnZXN0aW9uczogUGVyc29uYWxTdWdnZXN0aW9uW107XG4gICAgfT4oXCIvYXBpL3YxL3BlcnNvbmFsLXN1Z2dlc3Rpb25zXCIsIHsgc2lnbmFsIH0pO1xuICB9LFxuXG4gIHJhbmtQZXJzb25hbFN1Z2dlc3Rpb25zKCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICBhdmFpbGFibGU6IGJvb2xlYW47XG4gICAgICBlbmFibGVkOiBib29sZWFuO1xuICAgICAgbW9kZTogXCJkZXRlcm1pbmlzdGljXCIgfCBcIm1vZGVsXCI7XG4gICAgICBtb2RlbDogc3RyaW5nIHwgbnVsbDtcbiAgICAgIHByb21wdF9zaGEyNTY6IHN0cmluZyB8IG51bGw7XG4gICAgICBsYXRlbmN5X21zOiBudW1iZXI7XG4gICAgICBzdWdnZXN0aW9uczogUGVyc29uYWxTdWdnZXN0aW9uW107XG4gICAgfT4oXCIvYXBpL3YxL3BlcnNvbmFsLXN1Z2dlc3Rpb25zL3JhbmtcIiwgeyBtZXRob2Q6IFwiUE9TVFwiIH0pO1xuICB9LFxuXG4gIGRpc21pc3NQZXJzb25hbFN1Z2dlc3Rpb24oaWQ6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7IGlkOiBzdHJpbmc7IHN0YXRlOiBcImRpc21pc3NlZFwiIH0+KFxuICAgICAgYC9hcGkvdjEvcGVyc29uYWwtc3VnZ2VzdGlvbnMvJHtkaWdlc3RJZGVudGlmaWVyKGlkKX0vZGlzbWlzc2AsXG4gICAgICB7IG1ldGhvZDogXCJQT1NUXCIgfSxcbiAgICApO1xuICB9LFxuXG4gIGdvYWwoaWQ6IHN0cmluZywgc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248UGVyc29uYWxHb2FsPihcbiAgICAgIGAvYXBpL3YxL2dvYWxzLyR7aWRlbnRpZmllcihpZCl9YCxcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBjcmVhdGVHb2FsKGlucHV0OiBQZXJzb25hbEdvYWxDcmVhdGUsIGtleTogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPFBlcnNvbmFsR29hbD4oXCIvYXBpL3YxL2dvYWxzXCIsIHtcbiAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiLCBcIklkZW1wb3RlbmN5LUtleVwiOiBrZXkgfSxcbiAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KGlucHV0KSxcbiAgICB9KTtcbiAgfSxcblxuICB1cGRhdGVHb2FsKFxuICAgIGlkOiBzdHJpbmcsXG4gICAgcmV2aXNpb246IG51bWJlcixcbiAgICBpbnB1dDogUGFydGlhbDxcbiAgICAgIFBpY2s8XG4gICAgICAgIFBlcnNvbmFsR29hbENyZWF0ZSxcbiAgICAgICAgfCBcIm9iamVjdGl2ZVwiXG4gICAgICAgIHwgXCJzdWNjZXNzX2NyaXRlcmlhXCJcbiAgICAgICAgfCBcImNvbnN0cmFpbnRzXCJcbiAgICAgICAgfCBcImRlYWRsaW5lX2F0XCJcbiAgICAgICAgfCBcInRpbWV6b25lXCJcbiAgICAgICAgfCBcIm1pbGVzdG9uZXNcIlxuICAgICAgICB8IFwiYnVkZ2V0XCJcbiAgICAgICAgfCBcIm5leHRfcmV2aWV3X2F0XCJcbiAgICAgID5cbiAgICA+LFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248UGVyc29uYWxHb2FsPihcbiAgICAgIGAvYXBpL3YxL2dvYWxzLyR7aWRlbnRpZmllcihpZCl9YCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBBVENIXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBleHBlY3RlZF9yZXZpc2lvbjogcmV2aXNpb24sIC4uLmlucHV0IH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIHRyYW5zaXRpb25Hb2FsKFxuICAgIGlkOiBzdHJpbmcsXG4gICAgcmV2aXNpb246IG51bWJlcixcbiAgICBhY3Rpb246IFwicGF1c2VcIiB8IFwicmVzdW1lXCIgfCBcImNhbmNlbFwiLFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248UGVyc29uYWxHb2FsPihcbiAgICAgIGAvYXBpL3YxL2dvYWxzLyR7aWRlbnRpZmllcihpZCl9LyR7YWN0aW9ufWAsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBleHBlY3RlZF9yZXZpc2lvbjogcmV2aXNpb24gfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgcnVuR29hbChpZDogc3RyaW5nLCByZXZpc2lvbjogbnVtYmVyLCBvdXRwdXRMYW5ndWFnZTogc3RyaW5nLCBrZXk6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxBZ2VudFJ1bj4oXG4gICAgICBgL2FwaS92MS9nb2Fscy8ke2lkZW50aWZpZXIoaWQpfS9ydW5gLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiLCBcIklkZW1wb3RlbmN5LUtleVwiOiBrZXkgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgIGV4cGVjdGVkX3JldmlzaW9uOiByZXZpc2lvbixcbiAgICAgICAgICBvdXRwdXRfbGFuZ3VhZ2U6IG91dHB1dExhbmd1YWdlLFxuICAgICAgICB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcbn0gc2F0aXNmaWVzIFRoaXNUeXBlPEVuZHBvaW50Q29udGV4dD47XG4iLCAiaW1wb3J0IHsgdHJhbnNwb3J0S2V5LCB0eXBlIEVuZHBvaW50Q29udGV4dCB9IGZyb20gXCIuLi90cmFuc3BvcnRcIjtcbmltcG9ydCB7IGlkZW50aWZpZXIgfSBmcm9tIFwiLi4vdmFsaWRhdGlvblwiO1xuaW1wb3J0IHR5cGUge1xuICBBdXRvbWF0aW9uU2NoZWR1bGUsXG4gIFBlcnNvbmFsQXV0b21hdGlvbixcbiAgQXV0b21hdGlvbkhpc3RvcnlJdGVtLFxufSBmcm9tIFwiLi4vYWdlbnQtdHlwZXNcIjtcblxuZXhwb3J0IGNvbnN0IGF1dG9tYXRpb25zRW5kcG9pbnRzID0ge1xuICBhdXRvbWF0aW9ucyhzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICBlbmFibGVkOiBib29sZWFuO1xuICAgICAgYXV0b21hdGlvbnM6IFBlcnNvbmFsQXV0b21hdGlvbltdO1xuICAgIH0+KFwiL2FwaS92MS9hdXRvbWF0aW9uc1wiLCB7IHNpZ25hbCB9KTtcbiAgfSxcblxuICBjcmVhdGVBdXRvbWF0aW9uKFxuICAgIGlucHV0OiB7XG4gICAgICBnb2FsX2lkOiBzdHJpbmc7XG4gICAgICBnb2FsX3JldmlzaW9uOiBudW1iZXI7XG4gICAgICB0aW1lem9uZTogc3RyaW5nO1xuICAgICAgc2NoZWR1bGU6IEF1dG9tYXRpb25TY2hlZHVsZTtcbiAgICAgIHJ1bl9wcm9maWxlOlxuICAgICAgICB8IFwiZ29hbFwiXG4gICAgICAgIHwgXCJyZW1pbmRlclwiXG4gICAgICAgIHwgXCJicmllZmluZ1wiXG4gICAgICAgIHwgXCJtZWV0aW5nXCJcbiAgICAgICAgfCBcImVtYWlsXCJcbiAgICAgICAgfCBcImRlYWRsaW5lXCJcbiAgICAgICAgfCBcInByb2FjdGl2ZVwiO1xuICAgICAgY29ubmVjdG9yX3JlYWRfZ3JhbnRfaWRzOiBzdHJpbmdbXTtcbiAgICAgIHRvb2xfYWxsb3dsaXN0OiBQZXJzb25hbEF1dG9tYXRpb25bXCJ0b29sX2FsbG93bGlzdFwiXTtcbiAgICAgIG91dHB1dF9sYW5ndWFnZTogc3RyaW5nO1xuICAgICAgb3ZlcmxhcF9wb2xpY3k6IFwic2tpcFwiIHwgXCJidWZmZXJfb25lXCI7XG4gICAgICBjYXRjaHVwX3dpbmRvd19zZWNvbmRzOiBudW1iZXI7XG4gICAgICBxdWlldF9ob3VyczogeyBzdGFydDogc3RyaW5nOyBlbmQ6IHN0cmluZyB9IHwgbnVsbDtcbiAgICAgIGV4cGlyZXNfYXQ6IHN0cmluZyB8IG51bGw7XG4gICAgfSxcbiAgICBrZXk6IHN0cmluZyxcbiAgKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPFBlcnNvbmFsQXV0b21hdGlvbj4oXCIvYXBpL3YxL2F1dG9tYXRpb25zXCIsIHtcbiAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiLCBcIklkZW1wb3RlbmN5LUtleVwiOiBrZXkgfSxcbiAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KGlucHV0KSxcbiAgICB9KTtcbiAgfSxcblxuICB1cGRhdGVBdXRvbWF0aW9uKFxuICAgIGlkOiBzdHJpbmcsXG4gICAgcmV2aXNpb246IG51bWJlcixcbiAgICBpbnB1dDoge1xuICAgICAgc2NoZWR1bGU/OiBBdXRvbWF0aW9uU2NoZWR1bGU7XG4gICAgICBxdWlldF9ob3Vycz86IHsgc3RhcnQ6IHN0cmluZzsgZW5kOiBzdHJpbmcgfSB8IG51bGw7XG4gICAgICB0aW1lem9uZT86IHN0cmluZztcbiAgICAgIHRvb2xfYWxsb3dsaXN0PzogUGVyc29uYWxBdXRvbWF0aW9uW1widG9vbF9hbGxvd2xpc3RcIl07XG4gICAgICBjb25uZWN0b3JfcmVhZF9ncmFudF9pZHM/OiBzdHJpbmdbXTtcbiAgICB9LFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248UGVyc29uYWxBdXRvbWF0aW9uPihcbiAgICAgIGAvYXBpL3YxL2F1dG9tYXRpb25zLyR7aWRlbnRpZmllcihpZCl9YCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBBVENIXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBleHBlY3RlZF9yZXZpc2lvbjogcmV2aXNpb24sIC4uLmlucHV0IH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIGF1dG9tYXRpb25IaXN0b3J5KGlkOiBzdHJpbmcsIHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHsgaGlzdG9yeTogQXV0b21hdGlvbkhpc3RvcnlJdGVtW10gfT4oXG4gICAgICBgL2FwaS92MS9hdXRvbWF0aW9ucy8ke2lkZW50aWZpZXIoaWQpfS9oaXN0b3J5YCxcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICB0cmFuc2l0aW9uQXV0b21hdGlvbihcbiAgICBpZDogc3RyaW5nLFxuICAgIHJldmlzaW9uOiBudW1iZXIsXG4gICAgYWN0aW9uOiBcInBhdXNlXCIgfCBcInJlc3VtZVwiIHwgXCJjYW5jZWxcIixcbiAgKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPFBlcnNvbmFsQXV0b21hdGlvbj4oXG4gICAgICBgL2FwaS92MS9hdXRvbWF0aW9ucy8ke2lkZW50aWZpZXIoaWQpfS8ke2FjdGlvbn1gLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgZXhwZWN0ZWRfcmV2aXNpb246IHJldmlzaW9uIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxufSBzYXRpc2ZpZXMgVGhpc1R5cGU8RW5kcG9pbnRDb250ZXh0PjtcbiIsICJpbXBvcnQgeyB0cmFuc3BvcnRLZXksIHR5cGUgRW5kcG9pbnRDb250ZXh0IH0gZnJvbSBcIi4uL3RyYW5zcG9ydFwiO1xuaW1wb3J0IHsgaWRlbnRpZmllciwgZGlnZXN0SWRlbnRpZmllciB9IGZyb20gXCIuLi92YWxpZGF0aW9uXCI7XG5pbXBvcnQgdHlwZSB7XG4gIEFnZW50Tm90aWZpY2F0aW9uLFxuICBOb3RpZmljYXRpb25QcmVmZXJlbmNlcyxcbiAgQnJvd3NlclB1c2hDb25maWcsXG4gIEJyb3dzZXJQdXNoU3Vic2NyaXB0aW9uSW5wdXQsXG4gIE5vdGlmaWNhdGlvbkRpZ2VzdCxcbn0gZnJvbSBcIi4uL2FnZW50LXR5cGVzXCI7XG5cbmV4cG9ydCBjb25zdCBub3RpZmljYXRpb25zRW5kcG9pbnRzID0ge1xuICBub3RpZmljYXRpb25QcmVmZXJlbmNlcyhzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxOb3RpZmljYXRpb25QcmVmZXJlbmNlcz4oXG4gICAgICBcIi9hcGkvdjEvbm90aWZpY2F0aW9uLXByZWZlcmVuY2VzXCIsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gIH0sXG5cbiAgc2F2ZU5vdGlmaWNhdGlvblByZWZlcmVuY2VzKHZhbHVlOiBOb3RpZmljYXRpb25QcmVmZXJlbmNlcykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxOb3RpZmljYXRpb25QcmVmZXJlbmNlcz4oXG4gICAgICBcIi9hcGkvdjEvbm90aWZpY2F0aW9uLXByZWZlcmVuY2VzXCIsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQVVRcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh2YWx1ZSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgYnJvd3NlclB1c2hDb25maWcoc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248QnJvd3NlclB1c2hDb25maWc+KFxuICAgICAgXCIvYXBpL3YxL2Jyb3dzZXItcHVzaC9jb25maWdcIixcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBzYXZlQnJvd3NlclB1c2hTdWJzY3JpcHRpb24odmFsdWU6IEJyb3dzZXJQdXNoU3Vic2NyaXB0aW9uSW5wdXQpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgaWQ6IHN0cmluZztcbiAgICAgIGFjdGl2ZTogYm9vbGVhbjtcbiAgICAgIGV4cGlyZXNfYXQ6IHN0cmluZyB8IG51bGw7XG4gICAgfT4oXCIvYXBpL3YxL2Jyb3dzZXItcHVzaC9zdWJzY3JpcHRpb25zXCIsIHtcbiAgICAgIG1ldGhvZDogXCJQVVRcIixcbiAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHZhbHVlKSxcbiAgICB9KTtcbiAgfSxcblxuICBicm93c2VyUHVzaFN1YnNjcmlwdGlvblN0YXR1cyhlbmRwb2ludDogc3RyaW5nLCBzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7IGFjdGl2ZTogYm9vbGVhbiB9PihcbiAgICAgIFwiL2FwaS92MS9icm93c2VyLXB1c2gvc3Vic2NyaXB0aW9ucy9zdGF0dXNcIixcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IGVuZHBvaW50IH0pLFxuICAgICAgICBzaWduYWwsXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgZGVhY3RpdmF0ZUJyb3dzZXJQdXNoU3Vic2NyaXB0aW9uKGVuZHBvaW50OiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248eyBpZDogc3RyaW5nOyBhY3RpdmU6IGZhbHNlIH0+KFxuICAgICAgXCIvYXBpL3YxL2Jyb3dzZXItcHVzaC9zdWJzY3JpcHRpb25zL2RlYWN0aXZhdGVcIixcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IGVuZHBvaW50IH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIG5vdGlmaWNhdGlvbnMoc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgZW5hYmxlZDogYm9vbGVhbjtcbiAgICAgIG5vdGlmaWNhdGlvbnM6IEFnZW50Tm90aWZpY2F0aW9uW107XG4gICAgfT4oXCIvYXBpL3YxL25vdGlmaWNhdGlvbnNcIiwgeyBzaWduYWwgfSk7XG4gIH0sXG5cbiAgbm90aWZpY2F0aW9uRGlnZXN0cyhzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICBlbmFibGVkOiBib29sZWFuO1xuICAgICAgZGlnZXN0czogTm90aWZpY2F0aW9uRGlnZXN0W107XG4gICAgfT4oXCIvYXBpL3YxL25vdGlmaWNhdGlvbi1kaWdlc3RzXCIsIHsgc2lnbmFsIH0pO1xuICB9LFxuXG4gIHJlYWROb3RpZmljYXRpb25EaWdlc3QoaWQ6IHN0cmluZywgbm90aWZpY2F0aW9uSWRzOiBzdHJpbmdbXSkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICBpZDogc3RyaW5nO1xuICAgICAgbm90aWZpY2F0aW9uczogeyBpZDogc3RyaW5nOyBzdGF0ZTogXCJyZWFkXCI7IHJlYWRfYXQ6IHN0cmluZyB8IG51bGwgfVtdO1xuICAgIH0+KGAvYXBpL3YxL25vdGlmaWNhdGlvbi1kaWdlc3RzLyR7ZGlnZXN0SWRlbnRpZmllcihpZCl9L3JlYWRgLCB7XG4gICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBub3RpZmljYXRpb25faWRzOiBub3RpZmljYXRpb25JZHMgfSksXG4gICAgfSk7XG4gIH0sXG5cbiAgcmVhZE5vdGlmaWNhdGlvbihpZDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIGlkOiBzdHJpbmc7XG4gICAgICBzdGF0ZTogXCJyZWFkXCI7XG4gICAgICByZWFkX2F0OiBzdHJpbmc7XG4gICAgfT4oYC9hcGkvdjEvbm90aWZpY2F0aW9ucy8ke2lkZW50aWZpZXIoaWQpfS9yZWFkYCwgeyBtZXRob2Q6IFwiUE9TVFwiIH0pO1xuICB9LFxufSBzYXRpc2ZpZXMgVGhpc1R5cGU8RW5kcG9pbnRDb250ZXh0PjtcbiIsICJpbXBvcnQgeyB0cmFuc3BvcnRLZXksIHR5cGUgRW5kcG9pbnRDb250ZXh0IH0gZnJvbSBcIi4uL3RyYW5zcG9ydFwiO1xuaW1wb3J0IHsgaWRlbnRpZmllciB9IGZyb20gXCIuLi92YWxpZGF0aW9uXCI7XG5pbXBvcnQgdHlwZSB7IE1lbW9yeUZhY3QsIE1lbW9yeVByb3Bvc2FsIH0gZnJvbSBcIi4uL2FnZW50LXR5cGVzXCI7XG5cbmV4cG9ydCBjb25zdCBtZW1vcnlFbmRwb2ludHMgPSB7XG4gIG1lbW9yeShzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICBlbmFibGVkOiBib29sZWFuO1xuICAgICAgZmFjdHM6IE1lbW9yeUZhY3RbXTtcbiAgICAgIG1heF9zZWxlY3RlZF9mYWN0cz86IG51bWJlcjtcbiAgICB9PihcIi9hcGkvdjEvbWVtb3J5XCIsIHsgc2lnbmFsIH0pO1xuICB9LFxuXG4gIHVwZGF0ZU1lbW9yeUZhY3QoXG4gICAgaWQ6IHN0cmluZyxcbiAgICB2YWx1ZTogc3RyaW5nLFxuICAgIGxhbmd1YWdlOiBzdHJpbmcsXG4gICAgZXhwZWN0ZWRWZXJzaW9uOiBudW1iZXIsXG4gICAgZXhwaXJlc0F0OiBzdHJpbmcgfCBudWxsLFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248TWVtb3J5RmFjdD4oXG4gICAgICBgL2FwaS92MS9tZW1vcnkvJHtpZGVudGlmaWVyKGlkKX1gLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUFVUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgIHZhbHVlLFxuICAgICAgICAgIGxhbmd1YWdlLFxuICAgICAgICAgIGV4cGVjdGVkX3ZlcnNpb246IGV4cGVjdGVkVmVyc2lvbixcbiAgICAgICAgICBleHBpcmVzX2F0OiBleHBpcmVzQXQsXG4gICAgICAgIH0pLFxuICAgICAgfSxcbiAgICApO1xuICB9LFxuXG4gIGRlbGV0ZU1lbW9yeUZhY3QoaWQ6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7IGlkOiBzdHJpbmc7IGRlbGV0ZWQ6IGJvb2xlYW4gfT4oXG4gICAgICBgL2FwaS92MS9tZW1vcnkvJHtpZGVudGlmaWVyKGlkKX1gLFxuICAgICAgeyBtZXRob2Q6IFwiREVMRVRFXCIgfSxcbiAgICApO1xuICB9LFxuXG4gIG1lbW9yeVByb3Bvc2FscyhzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICBlbmFibGVkOiBib29sZWFuO1xuICAgICAgcHJvcG9zYWxzOiBNZW1vcnlQcm9wb3NhbFtdO1xuICAgIH0+KFwiL2FwaS92MS9tZW1vcnktcHJvcG9zYWxzXCIsIHsgc2lnbmFsIH0pO1xuICB9LFxuXG4gIGFjY2VwdE1lbW9yeVByb3Bvc2FsKGlkOiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248e1xuICAgICAgcHJvcG9zYWw6IE1lbW9yeVByb3Bvc2FsO1xuICAgICAgZmFjdDogTWVtb3J5RmFjdCB8IG51bGw7XG4gICAgfT4oYC9hcGkvdjEvbWVtb3J5LXByb3Bvc2Fscy8ke2lkZW50aWZpZXIoaWQpfS9hY2NlcHRgLCB7IG1ldGhvZDogXCJQT1NUXCIgfSk7XG4gIH0sXG5cbiAgcmVqZWN0TWVtb3J5UHJvcG9zYWwoaWQ6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxNZW1vcnlQcm9wb3NhbD4oXG4gICAgICBgL2FwaS92MS9tZW1vcnktcHJvcG9zYWxzLyR7aWRlbnRpZmllcihpZCl9L3JlamVjdGAsXG4gICAgICB7IG1ldGhvZDogXCJQT1NUXCIgfSxcbiAgICApO1xuICB9LFxufSBzYXRpc2ZpZXMgVGhpc1R5cGU8RW5kcG9pbnRDb250ZXh0PjtcbiIsICJpbXBvcnQgeyB0cmFuc3BvcnRLZXksIHR5cGUgRW5kcG9pbnRDb250ZXh0IH0gZnJvbSBcIi4uL3RyYW5zcG9ydFwiO1xuaW1wb3J0IHsgY29kZVJldmlld1JlcXVlc3RLZXksIGlkZW50aWZpZXIgfSBmcm9tIFwiLi4vdmFsaWRhdGlvblwiO1xuaW1wb3J0IHR5cGUge1xuICBBZ2VudFRvb2wsXG4gIEFnZW50QWN0aW9uUHJvcG9zYWwsXG4gIEFnZW50Q29udGV4dCxcbiAgQ29kZVJldmlld0RlY2lzaW9uLFxuICBDb2RlUHJvcG9zYWxTdW1tYXJ5LFxuICBDb2RlUHJvcG9zYWxEZXRhaWwsXG4gIEFnZW50UnVuLFxuICBBZ2VudFJ1bklucHV0LFxuICBFeHRlcm5hbEFjdGlvbixcbn0gZnJvbSBcIi4uL2FnZW50LXR5cGVzXCI7XG5cbmV4cG9ydCBjb25zdCBhZ2VudHNFbmRwb2ludHMgPSB7XG4gIHJldmlld2FibGVDb2RlUHJvcG9zYWxzKHJ1bklkOiBzdHJpbmcsIHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIHByb3Bvc2FsczogQ29kZVByb3Bvc2FsU3VtbWFyeVtdO1xuICAgICAgZXhlY3V0aW9uX2F1dGhvcml6ZWQ6IGZhbHNlO1xuICAgICAgZ2VuZXJhdGlvbl9lbmFibGVkOiBib29sZWFuO1xuICAgIH0+KGAvYXBpL3YxL2FnZW50LXJ1bnMvJHtpZGVudGlmaWVyKHJ1bklkKX0vY29kZS1wcm9wb3NhbHNgLCB7IHNpZ25hbCB9KTtcbiAgfSxcblxuICBhc3luYyBnZW5lcmF0ZU1vZGVsQ29kZVByb3Bvc2FsKHJ1bklkOiBzdHJpbmcsIGtleTogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPENvZGVQcm9wb3NhbERldGFpbD4oXG4gICAgICBgL2FwaS92MS9hZ2VudC1ydW5zLyR7aWRlbnRpZmllcihydW5JZCl9L2NvZGUtcHJvcG9zYWxzL2dlbmVyYXRlYCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczogeyBcIklkZW1wb3RlbmN5LUtleVwiOiBjb2RlUmV2aWV3UmVxdWVzdEtleShrZXkpIH0sXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgY29kZVByb3Bvc2FsKHJ1bklkOiBzdHJpbmcsIHByb3Bvc2FsSWQ6IHN0cmluZywgc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248Q29kZVByb3Bvc2FsRGV0YWlsPihcbiAgICAgIGAvYXBpL3YxL2FnZW50LXJ1bnMvJHtpZGVudGlmaWVyKHJ1bklkKX0vY29kZS1wcm9wb3NhbHMvJHtpZGVudGlmaWVyKHByb3Bvc2FsSWQpfWAsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gIH0sXG5cbiAgcmV2aWV3Q29kZVByb3Bvc2FsKFxuICAgIHJ1bklkOiBzdHJpbmcsXG4gICAgcHJvcG9zYWxJZDogc3RyaW5nLFxuICAgIGhhc2g6IHN0cmluZyxcbiAgICBkZWNpc2lvbjogXCJhcHByb3ZlXCIgfCBcInJlamVjdFwiLFxuICAgIGV4cGlyZXNBdDogc3RyaW5nLFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248Q29kZVJldmlld0RlY2lzaW9uPihcbiAgICAgIGAvYXBpL3YxL2FnZW50LXJ1bnMvJHtpZGVudGlmaWVyKHJ1bklkKX0vY29kZS1wcm9wb3NhbHMvJHtpZGVudGlmaWVyKHByb3Bvc2FsSWQpfS9yZXZpZXdgLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHtcbiAgICAgICAgICByZXZpZXdfc2hhMjU2OiBoYXNoLFxuICAgICAgICAgIGRlY2lzaW9uLFxuICAgICAgICAgIGV4cGlyZXNfYXQ6IGV4cGlyZXNBdCxcbiAgICAgICAgfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgcmV2b2tlQ29kZVByb3Bvc2FsKHJ1bklkOiBzdHJpbmcsIHByb3Bvc2FsSWQ6IHN0cmluZywgaGFzaDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHtcbiAgICAgIGlkOiBzdHJpbmc7XG4gICAgICBzdGF0ZTogXCJyZXZva2VkXCI7XG4gICAgICBzb3VyY2VfZXJhc2VkOiB0cnVlO1xuICAgICAgYXBwcm92YWxfZ3JhbnRlZDogZmFsc2U7XG4gICAgICBjb2RlX2V4ZWN1dGVkOiBmYWxzZTtcbiAgICB9PihcbiAgICAgIGAvYXBpL3YxL2FnZW50LXJ1bnMvJHtpZGVudGlmaWVyKHJ1bklkKX0vY29kZS1wcm9wb3NhbHMvJHtpZGVudGlmaWVyKHByb3Bvc2FsSWQpfS9yZXZva2VgLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgcmV2aWV3X3NoYTI1NjogaGFzaCB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcblxuICBhZ2VudENvbnRleHQoaWQ6IHN0cmluZywgc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248QWdlbnRDb250ZXh0PihcbiAgICAgIGAvYXBpL3YxL2FnZW50LXJ1bnMvJHtpZGVudGlmaWVyKGlkKX0vY29udGV4dGAsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gIH0sXG5cbiAgYWdlbnRUb29scyhzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7IGVuYWJsZWQ6IGJvb2xlYW47IHRvb2xzOiBBZ2VudFRvb2xbXSB9PihcbiAgICAgIFwiL2FwaS92MS9hZ2VudC10b29sc1wiLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICApO1xuICB9LFxuXG4gIGFnZW50UnVucyhzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7IHJ1bnM6IEFnZW50UnVuW10gfT4oXCIvYXBpL3YxL2FnZW50LXJ1bnNcIiwge1xuICAgICAgc2lnbmFsLFxuICAgIH0pO1xuICB9LFxuXG4gIGFnZW50UnVuKGlkOiBzdHJpbmcsIHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEFnZW50UnVuPihcbiAgICAgIGAvYXBpL3YxL2FnZW50LXJ1bnMvJHtpZGVudGlmaWVyKGlkKX1gLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICApO1xuICB9LFxuXG4gIGNyZWF0ZUFnZW50UnVuKGlucHV0OiBBZ2VudFJ1bklucHV0LCBrZXk6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxBZ2VudFJ1bj4oXCIvYXBpL3YxL2FnZW50LXJ1bnNcIiwge1xuICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsIFwiSWRlbXBvdGVuY3ktS2V5XCI6IGtleSB9LFxuICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoaW5wdXQpLFxuICAgIH0pO1xuICB9LFxuXG4gIGNhbmNlbEFnZW50UnVuKGlkOiBzdHJpbmcpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248QWdlbnRSdW4+KFxuICAgICAgYC9hcGkvdjEvYWdlbnQtcnVucy8ke2lkZW50aWZpZXIoaWQpfS9jYW5jZWxgLFxuICAgICAgeyBtZXRob2Q6IFwiUE9TVFwiIH0sXG4gICAgKTtcbiAgfSxcblxuICBwcm9tb3RlQWN0aW9uUHJvcG9zYWwoXG4gICAgcnVuSWQ6IHN0cmluZyxcbiAgICBwcm9wb3NhbElkOiBzdHJpbmcsXG4gICAgcHJvcG9zYWxIYXNoOiBzdHJpbmcsXG4gICAgY29ubmVjdGlvbklkOiBzdHJpbmcsXG4gICkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxFeHRlcm5hbEFjdGlvbj4oXG4gICAgICBgL2FwaS92MS9hZ2VudC1ydW5zLyR7aWRlbnRpZmllcihydW5JZCl9L2FjdGlvbi1wcm9wb3NhbHMvJHtpZGVudGlmaWVyKHByb3Bvc2FsSWQpfS9wcm9tb3RlYCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgICAgY29ubmVjdGlvbl9pZDogaWRlbnRpZmllcihjb25uZWN0aW9uSWQpLFxuICAgICAgICAgIHByb3Bvc2FsX2hhc2g6IHByb3Bvc2FsSGFzaCxcbiAgICAgICAgfSksXG4gICAgICB9LFxuICAgICk7XG4gIH0sXG5cbiAgZGlzbWlzc0FjdGlvblByb3Bvc2FsKFxuICAgIHJ1bklkOiBzdHJpbmcsXG4gICAgcHJvcG9zYWxJZDogc3RyaW5nLFxuICAgIHByb3Bvc2FsSGFzaDogc3RyaW5nLFxuICApIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248QWdlbnRBY3Rpb25Qcm9wb3NhbD4oXG4gICAgICBgL2FwaS92MS9hZ2VudC1ydW5zLyR7aWRlbnRpZmllcihydW5JZCl9L2FjdGlvbi1wcm9wb3NhbHMvJHtpZGVudGlmaWVyKHByb3Bvc2FsSWQpfS9kaXNtaXNzYCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IHByb3Bvc2FsX2hhc2g6IHByb3Bvc2FsSGFzaCB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgfSxcbn0gc2F0aXNmaWVzIFRoaXNUeXBlPEVuZHBvaW50Q29udGV4dD47XG4iLCAiaW1wb3J0IHtcbiAgdHJhbnNwb3J0S2V5LFxuICBXb3Jrc3BhY2VFcnJvcixcbiAgdHlwZSBFbmRwb2ludENvbnRleHQsXG59IGZyb20gXCIuLi90cmFuc3BvcnRcIjtcbmltcG9ydCB7IGlkZW50aWZpZXIgfSBmcm9tIFwiLi4vdmFsaWRhdGlvblwiO1xuaW1wb3J0IHR5cGUgeyBBcnRpZmFjdCwgQXJ0aWZhY3REZXRhaWwsIFNvdXJjZURvY3VtZW50IH0gZnJvbSBcIi4uL3dvcmstdHlwZXNcIjtcblxuY29uc3QgVEVYVF9BUlRJRkFDVF9UWVBFUyA9IG5ldyBTZXQoW1widGV4dC9wbGFpblwiLCBcInRleHQvbWFya2Rvd25cIl0pO1xuY29uc3QgTUFYX1RFWFRfQVJUSUZBQ1RfQllURVMgPSAxMDI0ICogMTAyNDtcbmNvbnN0IE1BWF9TT1VSQ0VfRE9DVU1FTlRfQllURVMgPSA4ICogMTAyNCAqIDEwMjQ7XG5cbi8qKiBPbmx5IHBsYWluLXRleHQgYW5kIE1hcmtkb3duIGZpbGVzIGFyZSBvcGVuZWQgaW4gdGhlIGVkaXRvci4gKi9cbmV4cG9ydCBmdW5jdGlvbiBpc1RleHRBcnRpZmFjdChcbiAgYXJ0aWZhY3Q6IFBpY2s8QXJ0aWZhY3QsIFwiZmlsZW5hbWVcIiB8IFwiY29udGVudF90eXBlXCI+LFxuKTogYm9vbGVhbiB7XG4gIGNvbnN0IG1pbWUgPSBhcnRpZmFjdC5jb250ZW50X3R5cGUuc3BsaXQoXCI7XCIpWzBdPy50cmltKCkudG9Mb3dlckNhc2UoKTtcbiAgY29uc3QgZXh0ZW5zaW9uID0gYXJ0aWZhY3QuZmlsZW5hbWUudG9Mb3dlckNhc2UoKS5zcGxpdChcIi5cIikucG9wKCkgPz8gXCJcIjtcbiAgcmV0dXJuIChcbiAgICBURVhUX0FSVElGQUNUX1RZUEVTLmhhcyhtaW1lID8/IFwiXCIpICYmXG4gICAgW1widHh0XCIsIFwibWRcIiwgXCJtYXJrZG93blwiXS5pbmNsdWRlcyhleHRlbnNpb24pXG4gICk7XG59XG5cbmV4cG9ydCBjb25zdCBkb2N1bWVudHNFbmRwb2ludHMgPSB7XG4gIGRvY3VtZW50cyhzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7IGRvY3VtZW50czogU291cmNlRG9jdW1lbnRbXSB9PihcbiAgICAgIFwiL2FwaS92MS9kb2N1bWVudHNcIixcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBkZWxldGVEb2N1bWVudChpZDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPHsgbWVzc2FnZTogc3RyaW5nIH0+KFxuICAgICAgYC9hcGkvdjEvZG9jdW1lbnRzLyR7aWRlbnRpZmllcihpZCl9YCxcbiAgICAgIHsgbWV0aG9kOiBcIkRFTEVURVwiIH0sXG4gICAgKTtcbiAgfSxcblxuICBkb2N1bWVudChpZDogc3RyaW5nLCBzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxTb3VyY2VEb2N1bWVudD4oXG4gICAgICBgL2FwaS92MS9kb2N1bWVudHMvJHtpZGVudGlmaWVyKGlkKX1gLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICApO1xuICB9LFxuXG4gIGFydGlmYWN0KGlkOiBzdHJpbmcsIHNpZ25hbD86IEFib3J0U2lnbmFsKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPEFydGlmYWN0RGV0YWlsPihcbiAgICAgIGAvYXBpL3YxL2FydGlmYWN0cy8ke2lkZW50aWZpZXIoaWQpfWAsXG4gICAgICB7IHNpZ25hbCB9LFxuICAgICk7XG4gIH0sXG5cbiAgYXN5bmMgdXBsb2FkKGZpbGU6IEZpbGUsIGlkZW1wb3RlbmN5S2V5Pzogc3RyaW5nKTogUHJvbWlzZTxTb3VyY2VEb2N1bWVudD4ge1xuICAgIGlmIChcbiAgICAgICEvXFwuKHR4dHxkb2N4fHBkZnxjc3Z8eGxzeHxwcHR4KSQvaS50ZXN0KGZpbGUubmFtZSkgfHxcbiAgICAgIGZpbGUuc2l6ZSA8IDAgfHxcbiAgICAgIChmaWxlLnNpemUgPT09IDAgJiYgIS9cXC50eHQkL2kudGVzdChmaWxlLm5hbWUpKSB8fFxuICAgICAgZmlsZS5zaXplID4gOCAqIDEwMjQgKiAxMDI0XG4gICAgKSB7XG4gICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICAgIFwiQ2hvb3NlIGEgVFhULCBET0NYLCBQREYsIENTViwgWExTWCwgb3IgUFBUWCBmaWxlIHVwIHRvIDggTUIuXCIsXG4gICAgICApO1xuICAgIH1cbiAgICBjb25zdCBkaWdlc3QgPSBhd2FpdCBjcnlwdG8uc3VidGxlLmRpZ2VzdChcbiAgICAgIFwiU0hBLTI1NlwiLFxuICAgICAgYXdhaXQgZmlsZS5hcnJheUJ1ZmZlcigpLFxuICAgICk7XG4gICAgY29uc3Qgc2hhMjU2ID0gQXJyYXkuZnJvbShuZXcgVWludDhBcnJheShkaWdlc3QpLCAoYnl0ZSkgPT5cbiAgICAgIGJ5dGUudG9TdHJpbmcoMTYpLnBhZFN0YXJ0KDIsIFwiMFwiKSxcbiAgICApLmpvaW4oXCJcIik7XG4gICAgaWYgKFxuICAgICAgaWRlbXBvdGVuY3lLZXkgIT09IHVuZGVmaW5lZCAmJlxuICAgICAgIS9eW0EtWmEtejAtOV8uOi1dezgsMTI4fSQvLnRlc3QoaWRlbXBvdGVuY3lLZXkpXG4gICAgKSB7XG4gICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXCJUaGUgdXBsb2FkIHJlcXVlc3Qga2V5IGlzIGludmFsaWQuXCIpO1xuICAgIH1cbiAgICBjb25zdCBkb2N1bWVudCA9IGF3YWl0IHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPFNvdXJjZURvY3VtZW50PihcbiAgICAgIFwiL2FwaS92MS9kb2N1bWVudHNcIixcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgIFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiLFxuICAgICAgICAgIC4uLihpZGVtcG90ZW5jeUtleSA/IHsgXCJJZGVtcG90ZW5jeS1LZXlcIjogaWRlbXBvdGVuY3lLZXkgfSA6IHt9KSxcbiAgICAgICAgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgIGZpbGVuYW1lOiBmaWxlLm5hbWUsXG4gICAgICAgICAgYnl0ZV9zaXplOiBmaWxlLnNpemUsXG4gICAgICAgICAgc2hhMjU2LFxuICAgICAgICB9KSxcbiAgICAgIH0sXG4gICAgKTtcbiAgICByZXR1cm4gKFxuICAgICAgYXdhaXQgdGhpc1t0cmFuc3BvcnRLZXldLnJlc3BvbnNlKFxuICAgICAgICBgL2FwaS92MS9kb2N1bWVudHMvJHtpZGVudGlmaWVyKGRvY3VtZW50LmlkKX0vY29udGVudGAsXG4gICAgICAgIHsgbWV0aG9kOiBcIlBVVFwiLCBib2R5OiBmaWxlIH0sXG4gICAgICAgIDQwMDAwLFxuICAgICAgKVxuICAgICkuanNvbigpO1xuICB9LFxuXG4gIC8qKlxuICAgKiBSZWFkIGEgYm91bmRlZCBwbGFpbi10ZXh0IHNvdXJjZSBkb2N1bWVudCB0aHJvdWdoIHRoZSBvd25lci1hdXRoZW50aWNhdGVkXG4gICAqIGNvbnRlbnQgcm91dGUuIFRoZSBzZXJ2ZXIgcmVjaGVja3Mgb3duZXJzaGlwIGFuZCBvYmplY3QgaW50ZWdyaXR5OyB0aGVcbiAgICogYnJvd3NlciBpbmRlcGVuZGVudGx5IHZlcmlmaWVzIHRoZSByZXR1cm5lZCBieXRlcyBiZWZvcmUgZGVjb2RpbmcgVVRGLTguXG4gICAqL1xuICBhc3luYyByZWFkVGV4dERvY3VtZW50KFxuICAgIHNvdXJjZTogU291cmNlRG9jdW1lbnQsXG4gICAgc2lnbmFsPzogQWJvcnRTaWduYWwsXG4gICk6IFByb21pc2U8c3RyaW5nPiB7XG4gICAgaWYgKFxuICAgICAgKHNvdXJjZS5raW5kICYmIHNvdXJjZS5raW5kICE9PSBcInR4dFwiKSB8fFxuICAgICAgIXNvdXJjZS5maWxlbmFtZS50b0xvd2VyQ2FzZSgpLmVuZHNXaXRoKFwiLnR4dFwiKVxuICAgICkge1xuICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFxuICAgICAgICBcIk9ubHkgcGxhaW4tdGV4dCBUWFQgZmlsZXMgY2FuIGJlIG9wZW5lZCBpbiB0aGUgZWRpdG9yLlwiLFxuICAgICAgKTtcbiAgICB9XG4gICAgaWYgKFxuICAgICAgIU51bWJlci5pc1NhZmVJbnRlZ2VyKHNvdXJjZS5ieXRlX3NpemUpIHx8XG4gICAgICBzb3VyY2UuYnl0ZV9zaXplIDwgMCB8fFxuICAgICAgc291cmNlLmJ5dGVfc2l6ZSA+IE1BWF9URVhUX0FSVElGQUNUX0JZVEVTXG4gICAgKSB7XG4gICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICAgIFwiVGhpcyB0ZXh0IGZpbGUgaXMgdG9vIGxhcmdlIHRvIHByZXZpZXcuIERvd25sb2FkIGl0IGluc3RlYWQuXCIsXG4gICAgICApO1xuICAgIH1cbiAgICBpZiAoIXNvdXJjZS5zaGEyNTYgfHwgIS9eW2EtZjAtOV17NjR9JC9pLnRlc3Qoc291cmNlLnNoYTI1NikpIHtcbiAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcbiAgICAgICAgXCJUaGlzIGZpbGUgaXMgbWlzc2luZyBhIHZhbGlkIGludGVncml0eSBjaGVja3N1bS5cIixcbiAgICAgICk7XG4gICAgfVxuICAgIGNvbnN0IGlkID0gaWRlbnRpZmllcihzb3VyY2UuaWQpO1xuICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgdGhpc1t0cmFuc3BvcnRLZXldLnJlc3BvbnNlKFxuICAgICAgYC9hcGkvdjEvZG9jdW1lbnRzLyR7aWR9L2NvbnRlbnRgLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICApO1xuICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgcmVzcG9uc2UuYXJyYXlCdWZmZXIoKTtcbiAgICBpZiAoYnl0ZXMuYnl0ZUxlbmd0aCAhPT0gc291cmNlLmJ5dGVfc2l6ZSkge1xuICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFxuICAgICAgICBcIlRoZSBkb3dubG9hZGVkIGZpbGUgc2l6ZSBkb2VzIG5vdCBtYXRjaCBpdHMgc2F2ZWQgbWV0YWRhdGEuXCIsXG4gICAgICApO1xuICAgIH1cbiAgICBjb25zdCBkaWdlc3QgPSBhd2FpdCBjcnlwdG8uc3VidGxlLmRpZ2VzdChcIlNIQS0yNTZcIiwgYnl0ZXMpO1xuICAgIGNvbnN0IGFjdHVhbCA9IEFycmF5LmZyb20obmV3IFVpbnQ4QXJyYXkoZGlnZXN0KSwgKGJ5dGUpID0+XG4gICAgICBieXRlLnRvU3RyaW5nKDE2KS5wYWRTdGFydCgyLCBcIjBcIiksXG4gICAgKS5qb2luKFwiXCIpO1xuICAgIGlmIChhY3R1YWwgIT09IHNvdXJjZS5zaGEyNTYudG9Mb3dlckNhc2UoKSkge1xuICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFxuICAgICAgICBcIlRoZSBkb3dubG9hZGVkIGZpbGUgZmFpbGVkIGl0cyBpbnRlZ3JpdHkgY2hlY2suIFVwbG9hZCBpdCBhZ2Fpbi5cIixcbiAgICAgICk7XG4gICAgfVxuICAgIHRyeSB7XG4gICAgICByZXR1cm4gbmV3IFRleHREZWNvZGVyKFwidXRmLThcIiwgeyBmYXRhbDogdHJ1ZSB9KS5kZWNvZGUoYnl0ZXMpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFxuICAgICAgICBcIlRoaXMgVFhUIGZpbGUgaXMgbm90IHZhbGlkIFVURi04IHRleHQgYW5kIGNhbm5vdCBiZSBvcGVuZWQgc2FmZWx5LlwiLFxuICAgICAgKTtcbiAgICB9XG4gIH0sXG5cbiAgLyoqIERvd25sb2FkIGEgc291cmNlIGRvY3VtZW50IHRocm91Z2ggdGhlIHNhbWUtb3JpZ2luIG93bmVyLWF1dGhlbnRpY2F0ZWQgcm91dGUuICovXG4gIGFzeW5jIGRvd25sb2FkU291cmNlRG9jdW1lbnQoXG4gICAgc291cmNlOiBTb3VyY2VEb2N1bWVudCxcbiAgICBzaWduYWw/OiBBYm9ydFNpZ25hbCxcbiAgKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgY29uc3QgZW1wdHlUZXh0ID1cbiAgICAgIHNvdXJjZS5maWxlbmFtZS50b0xvd2VyQ2FzZSgpLmVuZHNXaXRoKFwiLnR4dFwiKSAmJlxuICAgICAgKCFzb3VyY2Uua2luZCB8fCBzb3VyY2Uua2luZCA9PT0gXCJ0eHRcIik7XG4gICAgaWYgKFxuICAgICAgIU51bWJlci5pc1NhZmVJbnRlZ2VyKHNvdXJjZS5ieXRlX3NpemUpIHx8XG4gICAgICBzb3VyY2UuYnl0ZV9zaXplIDwgMCB8fFxuICAgICAgKHNvdXJjZS5ieXRlX3NpemUgPT09IDAgJiYgIWVtcHR5VGV4dCkgfHxcbiAgICAgIHNvdXJjZS5ieXRlX3NpemUgPiBNQVhfU09VUkNFX0RPQ1VNRU5UX0JZVEVTXG4gICAgKSB7XG4gICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICAgIFwiVGhpcyBzb3VyY2UgZmlsZSBleGNlZWRzIHRoZSA4IE1CIGRvd25sb2FkIGxpbWl0LlwiLFxuICAgICAgKTtcbiAgICB9XG4gICAgaWYgKHNvdXJjZS5zaGEyNTYgJiYgIS9eW2EtZjAtOV17NjR9JC9pLnRlc3Qoc291cmNlLnNoYTI1NikpIHtcbiAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcbiAgICAgICAgXCJUaGlzIGZpbGUgaXMgbWlzc2luZyBhIHZhbGlkIGludGVncml0eSBjaGVja3N1bS5cIixcbiAgICAgICk7XG4gICAgfVxuICAgIGNvbnN0IGlkID0gaWRlbnRpZmllcihzb3VyY2UuaWQpO1xuICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgdGhpc1t0cmFuc3BvcnRLZXldLnJlc3BvbnNlKFxuICAgICAgYC9hcGkvdjEvZG9jdW1lbnRzLyR7aWR9L2NvbnRlbnRgLFxuICAgICAgeyBzaWduYWwgfSxcbiAgICApO1xuICAgIGNvbnN0IGJsb2IgPSBhd2FpdCByZXNwb25zZS5ibG9iKCk7XG4gICAgc2lnbmFsPy50aHJvd0lmQWJvcnRlZCgpO1xuICAgIGlmIChibG9iLnNpemUgIT09IHNvdXJjZS5ieXRlX3NpemUpIHtcbiAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcbiAgICAgICAgXCJUaGUgZG93bmxvYWRlZCBmaWxlIHNpemUgZG9lcyBub3QgbWF0Y2ggaXRzIHNhdmVkIG1ldGFkYXRhLlwiLFxuICAgICAgKTtcbiAgICB9XG4gICAgY29uc3QgaHJlZiA9IFVSTC5jcmVhdGVPYmplY3RVUkwoYmxvYik7XG4gICAgY29uc3QgYW5jaG9yID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImFcIik7XG4gICAgYW5jaG9yLmhyZWYgPSBocmVmO1xuICAgIGFuY2hvci5kb3dubG9hZCA9IHNvdXJjZS5maWxlbmFtZTtcbiAgICBhbmNob3IucmVsID0gXCJub3JlZmVycmVyXCI7XG4gICAgZG9jdW1lbnQuYm9keS5hcHBlbmQoYW5jaG9yKTtcbiAgICBhbmNob3IuY2xpY2soKTtcbiAgICBhbmNob3IucmVtb3ZlKCk7XG4gICAgc2V0VGltZW91dCgoKSA9PiBVUkwucmV2b2tlT2JqZWN0VVJMKGhyZWYpLCAxMDAwMCk7XG4gIH0sXG5cbiAgYXN5bmMgZG93bmxvYWQoYXJ0aWZhY3Q6IEFydGlmYWN0LCBzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIGNvbnN0IGlkID0gaWRlbnRpZmllcihhcnRpZmFjdC5pZCk7XG4gICAgY29uc3QgdmFsdWUgPSBhd2FpdCB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICB1cmw6IHN0cmluZyB8IG51bGw7XG4gICAgICBjb250ZW50X3BhdGg6IHN0cmluZyB8IG51bGw7XG4gICAgfT4oYC9hcGkvdjEvYXJ0aWZhY3RzLyR7aWR9L2Rvd25sb2FkYCwgeyBzaWduYWwgfSk7XG4gICAgc2lnbmFsPy50aHJvd0lmQWJvcnRlZCgpO1xuICAgIGxldCBocmVmOiBzdHJpbmc7XG4gICAgbGV0IHJldm9rZSA9IGZhbHNlO1xuICAgIGlmICh2YWx1ZS51cmwpIHtcbiAgICAgIGNvbnN0IHVybCA9IG5ldyBVUkwodmFsdWUudXJsKTtcbiAgICAgIGlmICh1cmwucHJvdG9jb2wgIT09IFwiaHR0cHM6XCIgfHwgdXJsLnVzZXJuYW1lIHx8IHVybC5wYXNzd29yZClcbiAgICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFwiVGhlIGRvd25sb2FkIGxpbmsgaXMgaW52YWxpZC5cIik7XG4gICAgICBocmVmID0gdXJsLmhyZWY7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IGV4cGVjdGVkID0gYC9hcGkvdjEvYXJ0aWZhY3RzLyR7aWR9L2NvbnRlbnRgO1xuICAgICAgaWYgKHZhbHVlLmNvbnRlbnRfcGF0aCAhPT0gZXhwZWN0ZWQpXG4gICAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcIlRoZSBkb3dubG9hZCBsaW5rIGlzIGludmFsaWQuXCIpO1xuICAgICAgY29uc3QgYmxvYiA9IGF3YWl0IChcbiAgICAgICAgYXdhaXQgdGhpc1t0cmFuc3BvcnRLZXldLnJlc3BvbnNlKGV4cGVjdGVkLCB7IHNpZ25hbCB9KVxuICAgICAgKS5ibG9iKCk7XG4gICAgICBzaWduYWw/LnRocm93SWZBYm9ydGVkKCk7XG4gICAgICBocmVmID0gVVJMLmNyZWF0ZU9iamVjdFVSTChibG9iKTtcbiAgICAgIHJldm9rZSA9IHRydWU7XG4gICAgfVxuICAgIC8vIE5ldmVyIGF0dGFjaCB0aGUgYWNjb3VudCB0b2tlbiB0byBhbiBvYmplY3Qtc3RvcmFnZSBVUkwuXG4gICAgY29uc3QgYW5jaG9yID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImFcIik7XG4gICAgYW5jaG9yLmhyZWYgPSBocmVmO1xuICAgIGFuY2hvci5kb3dubG9hZCA9IGFydGlmYWN0LmZpbGVuYW1lO1xuICAgIGFuY2hvci5yZWwgPSBcIm5vcmVmZXJyZXJcIjtcbiAgICBkb2N1bWVudC5ib2R5LmFwcGVuZChhbmNob3IpO1xuICAgIGFuY2hvci5jbGljaygpO1xuICAgIGFuY2hvci5yZW1vdmUoKTtcbiAgICBpZiAocmV2b2tlKSBzZXRUaW1lb3V0KCgpID0+IFVSTC5yZXZva2VPYmplY3RVUkwoaHJlZiksIDEwMDAwKTtcbiAgfSxcblxuICAvKipcbiAgICogUmVhZCBhIGJvdW5kZWQgdGV4dCBhcnRpZmFjdCB0aHJvdWdoIHRoZSBhdXRoZW50aWNhdGVkIG93bmVyLXNjb3BlZCBBUEkuXG4gICAqIFNpZ25lZCBvYmplY3Qtc3RvcmFnZSBVUkxzIGFyZSBkZWxpYmVyYXRlbHkgaWdub3JlZDogdGhlIGNvbnRlbnQgcm91dGVcbiAgICogcmVjaGVja3Mgb3duZXJzaGlwIGFuZCBpbnRlZ3JpdHkgd2l0aG91dCBleHBvc2luZyBhIGJlYXJlciB0b2tlbiBvZmYtb3JpZ2luLlxuICAgKi9cbiAgYXN5bmMgcmVhZFRleHRBcnRpZmFjdChcbiAgICBhcnRpZmFjdDogQXJ0aWZhY3QsXG4gICAgc2lnbmFsPzogQWJvcnRTaWduYWwsXG4gICk6IFByb21pc2U8c3RyaW5nPiB7XG4gICAgaWYgKCFpc1RleHRBcnRpZmFjdChhcnRpZmFjdCkpXG4gICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICAgIFwiT25seSBwbGFpbi10ZXh0IGFuZCBNYXJrZG93biBmaWxlcyBjYW4gYmUgb3BlbmVkIGluIHRoZSBlZGl0b3IuXCIsXG4gICAgICApO1xuICAgIGlmIChcbiAgICAgICFOdW1iZXIuaXNTYWZlSW50ZWdlcihhcnRpZmFjdC5ieXRlX3NpemUpIHx8XG4gICAgICBhcnRpZmFjdC5ieXRlX3NpemUgPCAwIHx8XG4gICAgICBhcnRpZmFjdC5ieXRlX3NpemUgPiBNQVhfVEVYVF9BUlRJRkFDVF9CWVRFU1xuICAgICkge1xuICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFxuICAgICAgICBcIlRoaXMgdGV4dCBmaWxlIGlzIHRvbyBsYXJnZSB0byBwcmV2aWV3LiBEb3dubG9hZCBpdCBpbnN0ZWFkLlwiLFxuICAgICAgKTtcbiAgICB9XG4gICAgaWYgKCEvXlthLWYwLTldezY0fSQvaS50ZXN0KGFydGlmYWN0LnNoYTI1NikpXG4gICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICAgIFwiVGhpcyBmaWxlIGlzIG1pc3NpbmcgYSB2YWxpZCBpbnRlZ3JpdHkgY2hlY2tzdW0uXCIsXG4gICAgICApO1xuICAgIGNvbnN0IGlkID0gaWRlbnRpZmllcihhcnRpZmFjdC5pZCk7XG4gICAgY29uc3QgZXhwZWN0ZWQgPSBgL2FwaS92MS9hcnRpZmFjdHMvJHtpZH0vY29udGVudGA7XG4gICAgY29uc3QgbWV0YWRhdGEgPSBhd2FpdCB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7XG4gICAgICB1cmw6IHN0cmluZyB8IG51bGw7XG4gICAgICBjb250ZW50X3BhdGg6IHN0cmluZyB8IG51bGw7XG4gICAgfT4oYC9hcGkvdjEvYXJ0aWZhY3RzLyR7aWR9L2Rvd25sb2FkYCwgeyBzaWduYWwgfSk7XG4gICAgaWYgKG1ldGFkYXRhLmNvbnRlbnRfcGF0aCAhPT0gbnVsbCAmJiBtZXRhZGF0YS5jb250ZW50X3BhdGggIT09IGV4cGVjdGVkKSB7XG4gICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICAgIFwiVGhlIGFydGlmYWN0IGNvbnRlbnQgcm91dGUgZGlkIG5vdCBtYXRjaCB0aGlzIGZpbGUuXCIsXG4gICAgICApO1xuICAgIH1cbiAgICBpZiAobWV0YWRhdGEudXJsID09PSBudWxsICYmIG1ldGFkYXRhLmNvbnRlbnRfcGF0aCAhPT0gZXhwZWN0ZWQpIHtcbiAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcbiAgICAgICAgXCJUaGUgb3duZXItYXV0aGVudGljYXRlZCBjb250ZW50IHJvdXRlIGlzIHVuYXZhaWxhYmxlIGZvciB0aGlzIGZpbGUuXCIsXG4gICAgICApO1xuICAgIH1cbiAgICBpZiAoXG4gICAgICBtZXRhZGF0YS51cmwgIT09IG51bGwgJiZcbiAgICAgICh0eXBlb2YgbWV0YWRhdGEudXJsICE9PSBcInN0cmluZ1wiIHx8ICFtZXRhZGF0YS51cmwpXG4gICAgKSB7XG4gICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXCJUaGUgYXJ0aWZhY3QgZG93bmxvYWQgbWV0YWRhdGEgaXMgaW52YWxpZC5cIik7XG4gICAgfVxuXG4gICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCB0aGlzW3RyYW5zcG9ydEtleV0ucmVzcG9uc2UoXG4gICAgICBleHBlY3RlZCxcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgICAyNTAwMCxcbiAgICApO1xuICAgIGNvbnN0IGV4cGVjdGVkTWltZSA9IGFydGlmYWN0LmNvbnRlbnRfdHlwZVxuICAgICAgLnNwbGl0KFwiO1wiKVswXVxuICAgICAgPy50cmltKClcbiAgICAgIC50b0xvd2VyQ2FzZSgpO1xuICAgIGNvbnN0IHJlc3BvbnNlTWltZSA9IHJlc3BvbnNlLmhlYWRlcnNcbiAgICAgIC5nZXQoXCJjb250ZW50LXR5cGVcIilcbiAgICAgID8uc3BsaXQoXCI7XCIpWzBdXG4gICAgICA/LnRyaW0oKVxuICAgICAgLnRvTG93ZXJDYXNlKCk7XG4gICAgaWYgKFxuICAgICAgIWV4cGVjdGVkTWltZSB8fFxuICAgICAgIVRFWFRfQVJUSUZBQ1RfVFlQRVMuaGFzKGV4cGVjdGVkTWltZSkgfHxcbiAgICAgIHJlc3BvbnNlTWltZSAhPT0gZXhwZWN0ZWRNaW1lXG4gICAgKSB7XG4gICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICAgIFwiVGhlIHNlcnZlciByZXR1cm5lZCBhIGRpZmZlcmVudCBmaWxlIHR5cGUuIERvd25sb2FkIGl0IGluc3RlYWQuXCIsXG4gICAgICApO1xuICAgIH1cbiAgICBjb25zdCBieXRlcyA9IG5ldyBVaW50OEFycmF5KGF3YWl0IHJlc3BvbnNlLmFycmF5QnVmZmVyKCkpO1xuICAgIGlmIChcbiAgICAgIGJ5dGVzLmJ5dGVMZW5ndGggIT09IGFydGlmYWN0LmJ5dGVfc2l6ZSB8fFxuICAgICAgYnl0ZXMuYnl0ZUxlbmd0aCA+IE1BWF9URVhUX0FSVElGQUNUX0JZVEVTXG4gICAgKSB7XG4gICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICAgIFwiVGhlIHRleHQgZmlsZSBzaXplIGRpZCBub3QgbWF0Y2ggaXRzIHNhdmVkIG1ldGFkYXRhLlwiLFxuICAgICAgKTtcbiAgICB9XG4gICAgaWYgKCFnbG9iYWxUaGlzLmNyeXB0bz8uc3VidGxlKVxuICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFxuICAgICAgICBcIlRoaXMgYnJvd3NlciBjYW5ub3QgdmVyaWZ5IHRoZSBmaWxlLiBEb3dubG9hZCBpdCBpbnN0ZWFkLlwiLFxuICAgICAgKTtcbiAgICBjb25zdCBkaWdlc3QgPSBhd2FpdCBnbG9iYWxUaGlzLmNyeXB0by5zdWJ0bGUuZGlnZXN0KFwiU0hBLTI1NlwiLCBieXRlcyk7XG4gICAgY29uc3QgYWN0dWFsU2hhMjU2ID0gQXJyYXkuZnJvbShuZXcgVWludDhBcnJheShkaWdlc3QpLCAoYnl0ZSkgPT5cbiAgICAgIGJ5dGUudG9TdHJpbmcoMTYpLnBhZFN0YXJ0KDIsIFwiMFwiKSxcbiAgICApLmpvaW4oXCJcIik7XG4gICAgaWYgKGFjdHVhbFNoYTI1NiAhPT0gYXJ0aWZhY3Quc2hhMjU2LnRvTG93ZXJDYXNlKCkpIHtcbiAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcbiAgICAgICAgXCJUaGlzIGZpbGUgZmFpbGVkIGl0cyBpbnRlZ3JpdHkgY2hlY2suIERvd25sb2FkIGl0IGFnYWluLlwiLFxuICAgICAgKTtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBuZXcgVGV4dERlY29kZXIoXCJ1dGYtOFwiLCB7IGZhdGFsOiB0cnVlIH0pLmRlY29kZShieXRlcyk7XG4gICAgfSBjYXRjaCB7XG4gICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICAgIFwiVGhpcyBmaWxlIGlzIG5vdCB2YWxpZCBVVEYtOCB0ZXh0IGFuZCBjYW5ub3QgYmUgcHJldmlld2VkLlwiLFxuICAgICAgKTtcbiAgICB9XG4gIH0sXG59IHNhdGlzZmllcyBUaGlzVHlwZTxFbmRwb2ludENvbnRleHQ+O1xuIiwgImltcG9ydCB7XG4gIHRyYW5zcG9ydEtleSxcbiAgV29ya3NwYWNlRXJyb3IsXG4gIHR5cGUgRW5kcG9pbnRDb250ZXh0LFxuICB0eXBlIFdvcmtzcGFjZVRyYW5zcG9ydCxcbn0gZnJvbSBcIi4uL3RyYW5zcG9ydFwiO1xuaW1wb3J0IHsgaWRlbnRpZmllciB9IGZyb20gXCIuLi92YWxpZGF0aW9uXCI7XG5pbXBvcnQgdHlwZSB7XG4gIFRhc2tTdGF0ZSxcbiAgQ293b3JrZXJUYXNrLFxuICBUYXNrSW5wdXQsXG4gIFByb2dyZXNzRXZlbnQsXG59IGZyb20gXCIuLi93b3JrLXR5cGVzXCI7XG5cbmV4cG9ydCBjb25zdCB0ZXJtaW5hbCA9IChzdGF0ZTogVGFza1N0YXRlKSA9PlxuICBbXCJjb21wbGV0ZWRcIiwgXCJuZWVkc19pbnB1dFwiLCBcImZhaWxlZFwiLCBcImNhbmNlbGxlZFwiXS5pbmNsdWRlcyhzdGF0ZSk7XG5cbmV4cG9ydCBmdW5jdGlvbiBwYXJzZVByb2dyZXNzKGZyYW1lOiBzdHJpbmcpOiBQcm9ncmVzc0V2ZW50IHwgbnVsbCB7XG4gIGNvbnN0IGRhdGEgPSBmcmFtZVxuICAgIC5zcGxpdChcIlxcblwiKVxuICAgIC5maWx0ZXIoKGxpbmUpID0+IGxpbmUuc3RhcnRzV2l0aChcImRhdGE6XCIpKVxuICAgIC5tYXAoKGxpbmUpID0+IGxpbmUuc2xpY2UoNSkudHJpbSgpKVxuICAgIC5qb2luKFwiXFxuXCIpO1xuICBpZiAoIWRhdGEpIHJldHVybiBudWxsO1xuICBjb25zdCB2YWx1ZSA9IEpTT04ucGFyc2UoZGF0YSkgYXMgUHJvZ3Jlc3NFdmVudDtcbiAgaWYgKFxuICAgICFOdW1iZXIuaXNTYWZlSW50ZWdlcih2YWx1ZS5zZXF1ZW5jZSkgfHxcbiAgICB2YWx1ZS5zZXF1ZW5jZSA8IDEgfHxcbiAgICB0eXBlb2YgdmFsdWUubWVzc2FnZSAhPT0gXCJzdHJpbmdcIiB8fFxuICAgIHR5cGVvZiB2YWx1ZS5waGFzZSAhPT0gXCJzdHJpbmdcIiB8fFxuICAgICFbXG4gICAgICBcInF1ZXVlZFwiLFxuICAgICAgXCJydW5uaW5nXCIsXG4gICAgICBcImNhbmNlbGxpbmdcIixcbiAgICAgIFwiY29tcGxldGVkXCIsXG4gICAgICBcIm5lZWRzX2lucHV0XCIsXG4gICAgICBcImZhaWxlZFwiLFxuICAgICAgXCJjYW5jZWxsZWRcIixcbiAgICBdLmluY2x1ZGVzKHZhbHVlLnN0YXRlKVxuICApIHtcbiAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXCJUaGUgcHJvZ3Jlc3MgY29ubmVjdGlvbiB3YXMgaW50ZXJydXB0ZWQuXCIpO1xuICB9XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHBhdXNlKG1zOiBudW1iZXIsIHNpZ25hbDogQWJvcnRTaWduYWwpIHtcbiAgcmV0dXJuIG5ldyBQcm9taXNlPHZvaWQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBpZiAoc2lnbmFsLmFib3J0ZWQpIHtcbiAgICAgIHJlamVjdChuZXcgRE9NRXhjZXB0aW9uKFwiQWJvcnRlZFwiLCBcIkFib3J0RXJyb3JcIikpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBkb25lID0gKCkgPT4ge1xuICAgICAgc2lnbmFsLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJhYm9ydFwiLCBjYW5jZWwpO1xuICAgICAgcmVzb2x2ZSgpO1xuICAgIH07XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KGRvbmUsIG1zKTtcbiAgICBjb25zdCBjYW5jZWwgPSAoKSA9PiB7XG4gICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgc2lnbmFsLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJhYm9ydFwiLCBjYW5jZWwpO1xuICAgICAgcmVqZWN0KG5ldyBET01FeGNlcHRpb24oXCJBYm9ydGVkXCIsIFwiQWJvcnRFcnJvclwiKSk7XG4gICAgfTtcbiAgICBzaWduYWwuYWRkRXZlbnRMaXN0ZW5lcihcImFib3J0XCIsIGNhbmNlbCwgeyBvbmNlOiB0cnVlIH0pO1xuICB9KTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gc3RyZWFtVGFza1Byb2dyZXNzKFxuICB0cmFuc3BvcnQ6IFdvcmtzcGFjZVRyYW5zcG9ydCxcbiAgaWQ6IHN0cmluZyxcbiAgYWZ0ZXI6IG51bWJlcixcbiAgc2lnbmFsOiBBYm9ydFNpZ25hbCxcbiAgcmVjZWl2ZTogKGV2ZW50OiBQcm9ncmVzc0V2ZW50KSA9PiB2b2lkLFxuKSB7XG4gIGNvbnN0IGNvbnRyb2xsZXIgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGFib3J0ID0gKCkgPT4gY29udHJvbGxlci5hYm9ydCgpO1xuICBzaWduYWwuYWRkRXZlbnRMaXN0ZW5lcihcImFib3J0XCIsIGFib3J0LCB7IG9uY2U6IHRydWUgfSk7XG4gIGlmIChzaWduYWwuYWJvcnRlZCkgY29udHJvbGxlci5hYm9ydCgpO1xuICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoYWJvcnQsIDMwMDAwKTtcbiAgbGV0IHJlYWRlcjogUmVhZGFibGVTdHJlYW1EZWZhdWx0UmVhZGVyPFVpbnQ4QXJyYXk+IHwgdW5kZWZpbmVkO1xuICB0cnkge1xuICAgIGNvbnN0IHJlcXVlc3QgPSBhd2FpdCB0cmFuc3BvcnQucmVxdWVzdChcbiAgICAgIGAvYXBpL3YxL3Rhc2tzLyR7aWRlbnRpZmllcihpZCl9L2V2ZW50cz9zdHJlYW09dHJ1ZSZhZnRlcj0ke2FmdGVyfWAsXG4gICAgICB7IGhlYWRlcnM6IHsgQWNjZXB0OiBcInRleHQvZXZlbnQtc3RyZWFtXCIgfSwgc2lnbmFsOiBjb250cm9sbGVyLnNpZ25hbCB9LFxuICAgICk7XG4gICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBmZXRjaChyZXF1ZXN0LnVybCwgcmVxdWVzdC5vcHRpb25zKTtcbiAgICBpZiAoXG4gICAgICAhcmVzcG9uc2Uub2sgfHxcbiAgICAgICFyZXNwb25zZS5oZWFkZXJzLmdldChcIkNvbnRlbnQtVHlwZVwiKT8uaW5jbHVkZXMoXCJ0ZXh0L2V2ZW50LXN0cmVhbVwiKSB8fFxuICAgICAgIXJlc3BvbnNlLmJvZHlcbiAgICApIHtcbiAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcIlJlY29ubmVjdGluZyB0byB5b3VyIHRhc2tcdTIwMjZcIiwgcmVzcG9uc2Uuc3RhdHVzKTtcbiAgICB9XG4gICAgcmVhZGVyID0gcmVzcG9uc2UuYm9keS5nZXRSZWFkZXIoKTtcbiAgICBjb25zdCBkZWNvZGVyID0gbmV3IFRleHREZWNvZGVyKCk7XG4gICAgbGV0IGJ1ZmZlciA9IFwiXCI7XG4gICAgZm9yICg7Oykge1xuICAgICAgY29uc3QgeyB2YWx1ZSwgZG9uZSB9ID0gYXdhaXQgcmVhZGVyLnJlYWQoKTtcbiAgICAgIGlmIChkb25lKSBicmVhaztcbiAgICAgIGJ1ZmZlciArPSBkZWNvZGVyLmRlY29kZSh2YWx1ZSwgeyBzdHJlYW06IHRydWUgfSk7XG4gICAgICBpZiAoYnVmZmVyLmxlbmd0aCA+IDY1NTM2KVxuICAgICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXCJQcm9ncmVzcyByZXNwb25zZSB3YXMgdG9vIGxhcmdlLlwiKTtcbiAgICAgIGxldCBib3VuZGFyeTogbnVtYmVyO1xuICAgICAgd2hpbGUgKChib3VuZGFyeSA9IGJ1ZmZlci5pbmRleE9mKFwiXFxuXFxuXCIpKSA+PSAwKSB7XG4gICAgICAgIGNvbnN0IGV2ZW50ID0gcGFyc2VQcm9ncmVzcyhidWZmZXIuc2xpY2UoMCwgYm91bmRhcnkpKTtcbiAgICAgICAgYnVmZmVyID0gYnVmZmVyLnNsaWNlKGJvdW5kYXJ5ICsgMik7XG4gICAgICAgIGlmIChldmVudCkgcmVjZWl2ZShldmVudCk7XG4gICAgICB9XG4gICAgfVxuICB9IGZpbmFsbHkge1xuICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgc2lnbmFsLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJhYm9ydFwiLCBhYm9ydCk7XG4gICAgYXdhaXQgcmVhZGVyPy5jYW5jZWwoKS5jYXRjaCgoKSA9PiB1bmRlZmluZWQpO1xuICB9XG59XG5cbmV4cG9ydCBjb25zdCB0YXNrc0VuZHBvaW50cyA9IHtcbiAgbGlzdChzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjx7IHRhc2tzOiBDb3dvcmtlclRhc2tbXSB9PihcIi9hcGkvdjEvdGFza3NcIiwge1xuICAgICAgc2lnbmFsLFxuICAgIH0pO1xuICB9LFxuXG4gIHRhc2soaWQ6IHN0cmluZywgc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICByZXR1cm4gdGhpc1t0cmFuc3BvcnRLZXldLmpzb248Q293b3JrZXJUYXNrPihcbiAgICAgIGAvYXBpL3YxL3Rhc2tzLyR7aWRlbnRpZmllcihpZCl9YCxcbiAgICAgIHsgc2lnbmFsIH0sXG4gICAgKTtcbiAgfSxcblxuICBjYW5jZWwoaWQ6IHN0cmluZykge1xuICAgIHJldHVybiB0aGlzW3RyYW5zcG9ydEtleV0uanNvbjxDb3dvcmtlclRhc2s+KFxuICAgICAgYC9hcGkvdjEvdGFza3MvJHtpZGVudGlmaWVyKGlkKX0vY2FuY2VsYCxcbiAgICAgIHsgbWV0aG9kOiBcIlBPU1RcIiB9LFxuICAgICk7XG4gIH0sXG5cbiAgY3JlYXRlKGlucHV0OiBUYXNrSW5wdXQsIGtleTogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXNbdHJhbnNwb3J0S2V5XS5qc29uPENvd29ya2VyVGFzaz4oXCIvYXBpL3YxL3Rhc2tzXCIsIHtcbiAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiLCBcIklkZW1wb3RlbmN5LUtleVwiOiBrZXkgfSxcbiAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KGlucHV0KSxcbiAgICB9KTtcbiAgfSxcblxuICBhc3luYyB3YXRjaChcbiAgICBpZDogc3RyaW5nLFxuICAgIHNpZ25hbDogQWJvcnRTaWduYWwsXG4gICAgc25hcHNob3Q6ICh0YXNrOiBDb3dvcmtlclRhc2spID0+IHZvaWQsXG4gICAgcHJvZ3Jlc3M6IChldmVudDogUHJvZ3Jlc3NFdmVudCkgPT4gdm9pZCxcbiAgICBjb25uZWN0aW9uOiAobWVzc2FnZTogc3RyaW5nKSA9PiB2b2lkLFxuICApIHtcbiAgICBsZXQgY3Vyc29yID0gMDtcbiAgICB3aGlsZSAoIXNpZ25hbC5hYm9ydGVkKSB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCB0YXNrID0gYXdhaXQgdGhpcy50YXNrKGlkLCBzaWduYWwpO1xuICAgICAgICBpZiAoc2lnbmFsLmFib3J0ZWQpIHJldHVybjtcbiAgICAgICAgY3Vyc29yID0gTWF0aC5tYXgoY3Vyc29yLCB0YXNrLmV2ZW50X3NlcXVlbmNlKTtcbiAgICAgICAgc25hcHNob3QodGFzayk7XG4gICAgICAgIGNvbm5lY3Rpb24oXCJcIik7XG4gICAgICAgIGlmICh0ZXJtaW5hbCh0YXNrLnN0YXRlKSkgcmV0dXJuO1xuICAgICAgICBhd2FpdCBzdHJlYW1UYXNrUHJvZ3Jlc3MoXG4gICAgICAgICAgdGhpc1t0cmFuc3BvcnRLZXldLFxuICAgICAgICAgIGlkLFxuICAgICAgICAgIGN1cnNvcixcbiAgICAgICAgICBzaWduYWwsXG4gICAgICAgICAgKGV2ZW50KSA9PiB7XG4gICAgICAgICAgICBpZiAoc2lnbmFsLmFib3J0ZWQgfHwgZXZlbnQuc2VxdWVuY2UgPD0gY3Vyc29yKSByZXR1cm47XG4gICAgICAgICAgICBjdXJzb3IgPSBldmVudC5zZXF1ZW5jZTtcbiAgICAgICAgICAgIHByb2dyZXNzKGV2ZW50KTtcbiAgICAgICAgICB9LFxuICAgICAgICApO1xuICAgICAgICBhd2FpdCBwYXVzZSg3MDAsIHNpZ25hbCk7XG4gICAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgICBpZiAoc2lnbmFsLmFib3J0ZWQpIHJldHVybjtcbiAgICAgICAgaWYgKFxuICAgICAgICAgIGVycm9yIGluc3RhbmNlb2YgV29ya3NwYWNlRXJyb3IgJiZcbiAgICAgICAgICBbNDAxLCA0MDRdLmluY2x1ZGVzKGVycm9yLnN0YXR1cylcbiAgICAgICAgKSB7XG4gICAgICAgICAgY29ubmVjdGlvbihlcnJvci5tZXNzYWdlKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgY29ubmVjdGlvbihcIlJlY29ubmVjdGluZy4gWW91ciB0YXNrIGNvbnRpbnVlcyBpbiB0aGUgYmFja2dyb3VuZC5cIik7XG4gICAgICAgIC8vIEZldGNoaW5nIHRoZSBzbmFwc2hvdCBhdCB0aGUgdG9wIG9mIHRoZSBsb29wIGlzIHRoZSBwb2xsaW5nIGZhbGxiYWNrLlxuICAgICAgICBhd2FpdCBwYXVzZSg0MDAwLCBzaWduYWwpLmNhdGNoKCgpID0+IHVuZGVmaW5lZCk7XG4gICAgICB9XG4gICAgfVxuICB9LFxufSBzYXRpc2ZpZXMgVGhpc1R5cGU8XG4gIEVuZHBvaW50Q29udGV4dCAmIHtcbiAgICB0YXNrKGlkOiBzdHJpbmcsIHNpZ25hbD86IEFib3J0U2lnbmFsKTogUHJvbWlzZTxDb3dvcmtlclRhc2s+O1xuICB9XG4+O1xuIiwgImltcG9ydCB7IHdvcmtzcGFjZUVuZHBvaW50cyB9IGZyb20gXCIuL2VuZHBvaW50cy93b3Jrc3BhY2VcIjtcbmltcG9ydCB7IGNvbnZlcnNhdGlvbnNFbmRwb2ludHMgfSBmcm9tIFwiLi9lbmRwb2ludHMvY29udmVyc2F0aW9uc1wiO1xuaW1wb3J0IHsgcHJvamVjdHNFbmRwb2ludHMgfSBmcm9tIFwiLi9lbmRwb2ludHMvcHJvamVjdHNcIjtcbmltcG9ydCB7IGZseUVuZHBvaW50cyB9IGZyb20gXCIuL2VuZHBvaW50cy9mbHlcIjtcbmltcG9ydCB7IGdpdGh1YkVuZHBvaW50cyB9IGZyb20gXCIuL2VuZHBvaW50cy9naXRodWJcIjtcbmltcG9ydCB7IGNvbm5lY3Rpb25zRW5kcG9pbnRzIH0gZnJvbSBcIi4vZW5kcG9pbnRzL2Nvbm5lY3Rpb25zXCI7XG5pbXBvcnQgeyBicm93c2VyRW5kcG9pbnRzIH0gZnJvbSBcIi4vZW5kcG9pbnRzL2Jyb3dzZXJcIjtcbmltcG9ydCB7IHNhbmRib3hFbmRwb2ludHMgfSBmcm9tIFwiLi9lbmRwb2ludHMvc2FuZGJveFwiO1xuaW1wb3J0IHsgYWN0aW9uc0VuZHBvaW50cyB9IGZyb20gXCIuL2VuZHBvaW50cy9hY3Rpb25zXCI7XG5pbXBvcnQgeyB0cmFuc2FjdGlvbnNFbmRwb2ludHMgfSBmcm9tIFwiLi9lbmRwb2ludHMvdHJhbnNhY3Rpb25zXCI7XG5pbXBvcnQgeyBuZWdvdGlhdGlvbnNFbmRwb2ludHMgfSBmcm9tIFwiLi9lbmRwb2ludHMvbmVnb3RpYXRpb25zXCI7XG5pbXBvcnQgeyBnb2Fsc0VuZHBvaW50cyB9IGZyb20gXCIuL2VuZHBvaW50cy9nb2Fsc1wiO1xuaW1wb3J0IHsgYXV0b21hdGlvbnNFbmRwb2ludHMgfSBmcm9tIFwiLi9lbmRwb2ludHMvYXV0b21hdGlvbnNcIjtcbmltcG9ydCB7IG5vdGlmaWNhdGlvbnNFbmRwb2ludHMgfSBmcm9tIFwiLi9lbmRwb2ludHMvbm90aWZpY2F0aW9uc1wiO1xuaW1wb3J0IHsgbWVtb3J5RW5kcG9pbnRzIH0gZnJvbSBcIi4vZW5kcG9pbnRzL21lbW9yeVwiO1xuaW1wb3J0IHsgYWdlbnRzRW5kcG9pbnRzIH0gZnJvbSBcIi4vZW5kcG9pbnRzL2FnZW50c1wiO1xuaW1wb3J0IHsgZG9jdW1lbnRzRW5kcG9pbnRzIH0gZnJvbSBcIi4vZW5kcG9pbnRzL2RvY3VtZW50c1wiO1xuaW1wb3J0IHsgdGFza3NFbmRwb2ludHMgfSBmcm9tIFwiLi9lbmRwb2ludHMvdGFza3NcIjtcbmltcG9ydCB7IHRyYW5zcG9ydEtleSwgV29ya3NwYWNlVHJhbnNwb3J0IH0gZnJvbSBcIi4vdHJhbnNwb3J0XCI7XG5cbmV4cG9ydCB7IGlzVGV4dEFydGlmYWN0IH0gZnJvbSBcIi4vZW5kcG9pbnRzL2RvY3VtZW50c1wiO1xuZXhwb3J0IHsgcGFyc2VQcm9ncmVzcywgcGF1c2UsIHRlcm1pbmFsIH0gZnJvbSBcIi4vZW5kcG9pbnRzL3Rhc2tzXCI7XG5leHBvcnQgeyB0cnVzdGVkQmFzZSwgV29ya3NwYWNlRXJyb3IgfSBmcm9tIFwiLi90cmFuc3BvcnRcIjtcbmV4cG9ydCB7IHNvdXJjZUxpbmsgfSBmcm9tIFwiLi92YWxpZGF0aW9uXCI7XG5cbmV4cG9ydCBjbGFzcyBDb3dvcmtlckNsaWVudCB7XG4gIHJlYWRvbmx5IFt0cmFuc3BvcnRLZXldOiBXb3Jrc3BhY2VUcmFuc3BvcnQ7XG5cbiAgY29uc3RydWN0b3IoYmFzZTogc3RyaW5nLCBnZXRUb2tlbjogKCkgPT4gUHJvbWlzZTxzdHJpbmcgfCBudWxsPikge1xuICAgIHRoaXNbdHJhbnNwb3J0S2V5XSA9IG5ldyBXb3Jrc3BhY2VUcmFuc3BvcnQoYmFzZSwgZ2V0VG9rZW4pO1xuICB9XG59XG5cbmNvbnN0IGVuZHBvaW50cyA9IHtcbiAgLi4ud29ya3NwYWNlRW5kcG9pbnRzLFxuICAuLi5jb252ZXJzYXRpb25zRW5kcG9pbnRzLFxuICAuLi5wcm9qZWN0c0VuZHBvaW50cyxcbiAgLi4uZmx5RW5kcG9pbnRzLFxuICAuLi5naXRodWJFbmRwb2ludHMsXG4gIC4uLmNvbm5lY3Rpb25zRW5kcG9pbnRzLFxuICAuLi5icm93c2VyRW5kcG9pbnRzLFxuICAuLi5zYW5kYm94RW5kcG9pbnRzLFxuICAuLi5hY3Rpb25zRW5kcG9pbnRzLFxuICAuLi50cmFuc2FjdGlvbnNFbmRwb2ludHMsXG4gIC4uLm5lZ290aWF0aW9uc0VuZHBvaW50cyxcbiAgLi4uZ29hbHNFbmRwb2ludHMsXG4gIC4uLmF1dG9tYXRpb25zRW5kcG9pbnRzLFxuICAuLi5ub3RpZmljYXRpb25zRW5kcG9pbnRzLFxuICAuLi5tZW1vcnlFbmRwb2ludHMsXG4gIC4uLmFnZW50c0VuZHBvaW50cyxcbiAgLi4uZG9jdW1lbnRzRW5kcG9pbnRzLFxuICAuLi50YXNrc0VuZHBvaW50cyxcbn07XG50eXBlIEVuZHBvaW50cyA9IHR5cGVvZiBlbmRwb2ludHM7XG5cbmV4cG9ydCBpbnRlcmZhY2UgQ293b3JrZXJDbGllbnQgZXh0ZW5kcyBFbmRwb2ludHMge31cblxuLy8gUHJlc2VydmUgdGhlIGNsYXNzIHByb3RvdHlwZSBhbmQgaXRzIG1ldGhvZCBkZXNjcmlwdG9ycyBmb3IgZXhpc3RpbmcgY2FsbGVycy5cbmZvciAoY29uc3QgW25hbWUsIG1ldGhvZF0gb2YgT2JqZWN0LmVudHJpZXMoZW5kcG9pbnRzKSkge1xuICBPYmplY3QuZGVmaW5lUHJvcGVydHkoQ293b3JrZXJDbGllbnQucHJvdG90eXBlLCBuYW1lLCB7XG4gICAgdmFsdWU6IG1ldGhvZCxcbiAgICBjb25maWd1cmFibGU6IHRydWUsXG4gICAgd3JpdGFibGU6IHRydWUsXG4gIH0pO1xufVxuIiwgImltcG9ydCB0eXBlIHsgQ293b3JrZXJDbGllbnQgfSBmcm9tIFwiQHJ1a2gvY293b3JrZXItY2xpZW50XCI7XG5pbXBvcnQgeyBXb3Jrc3BhY2VFcnJvciB9IGZyb20gXCJAcnVraC9jb3dvcmtlci1jbGllbnRcIjtcblxuY29uc3Qgc3RvcmFnZUtleSA9IFwic2h1ZGRobzpnb29nbGUtY29ubmVjdFwiO1xuLy8gQ2FwdHVyZS9zdHJpcCBHb29nbGUncyBjb2RlIGJlZm9yZSBTdXBhYmFzZSdzIGRldGVjdFNlc3Npb25JblVybCBjYW4gdHJlYXRcbi8vIGl0IGFzIGEgU2h1ZGRobyBzaWduLWluIGNvZGUuIE5vIGNvZGUgb3IgdG9rZW4gaXMgcGVyc2lzdGVkIGJ5IHRoaXMgbW9kdWxlLlxuY29uc3QgaXNHb29nbGVDYWxsYmFja1JvdXRlID1cbiAgdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJlxuICB3aW5kb3cubG9jYXRpb24ucGF0aG5hbWUgPT09IFwiL29hdXRoL2dvb2dsZS9jYWxsYmFja1wiO1xuY29uc3QgY2FsbGJhY2sgPSBpc0dvb2dsZUNhbGxiYWNrUm91dGVcbiAgPyBuZXcgVVJMU2VhcmNoUGFyYW1zKHdpbmRvdy5sb2NhdGlvbi5zZWFyY2gpXG4gIDogbnVsbDtcbmlmIChpc0dvb2dsZUNhbGxiYWNrUm91dGUpIHdpbmRvdy5oaXN0b3J5LnJlcGxhY2VTdGF0ZShudWxsLCBcIlwiLCBcIi9cIik7XG5sZXQgY29tcGxldGlvbjogeyBhY2NvdW50OiBzdHJpbmc7IHByb21pc2U6IFByb21pc2U8c3RyaW5nIHwgbnVsbD4gfSB8IG51bGwgPVxuICBudWxsO1xuXG5leHBvcnQgZnVuY3Rpb24gaGFzUGVuZGluZ0dvb2dsZUNhbGxiYWNrKCk6IGJvb2xlYW4ge1xuICByZXR1cm4gY2FsbGJhY2sgIT09IG51bGwgJiYgY29tcGxldGlvbiA9PT0gbnVsbDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdvb2dsZUF1dGhvcml6YXRpb25VUkwoXG4gIHZhbHVlOiBzdHJpbmcsXG4gIHN0YXRlOiBzdHJpbmcsXG4gIG9yaWdpbjogc3RyaW5nLFxuKTogc3RyaW5nIHtcbiAgY29uc3QgdXJsID0gbmV3IFVSTCh2YWx1ZSk7XG4gIGNvbnN0IHJlZGlyZWN0ID0gbmV3IFVSTCh1cmwuc2VhcmNoUGFyYW1zLmdldChcInJlZGlyZWN0X3VyaVwiKSA/PyBcIlwiKTtcbiAgaWYgKFxuICAgIHVybC5vcmlnaW4gIT09IFwiaHR0cHM6Ly9hY2NvdW50cy5nb29nbGUuY29tXCIgfHxcbiAgICB1cmwucGF0aG5hbWUgIT09IFwiL28vb2F1dGgyL3YyL2F1dGhcIiB8fFxuICAgIHVybC51c2VybmFtZSB8fFxuICAgIHVybC5wYXNzd29yZCB8fFxuICAgIHVybC5oYXNoIHx8XG4gICAgdXJsLnNlYXJjaFBhcmFtcy5nZXQoXCJzdGF0ZVwiKSAhPT0gc3RhdGUgfHxcbiAgICAhL15bQS1aYS16MC05Xy1dezQzfSQvLnRlc3Qoc3RhdGUpIHx8XG4gICAgcmVkaXJlY3Qub3JpZ2luICE9PSBvcmlnaW4gfHxcbiAgICByZWRpcmVjdC5wYXRobmFtZSAhPT0gXCIvb2F1dGgvZ29vZ2xlL2NhbGxiYWNrXCIgfHxcbiAgICByZWRpcmVjdC5zZWFyY2ggfHxcbiAgICByZWRpcmVjdC5oYXNoXG4gICkge1xuICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcbiAgICAgIFwiVGhlIEdvb2dsZSBjb25uZWN0aW9uIHJlZGlyZWN0IGlzIG5vdCBjb25maWd1cmVkIGZvciB0aGlzIHNpdGUuXCIsXG4gICAgKTtcbiAgfVxuICByZXR1cm4gdXJsLmhyZWY7XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBiZWdpbkdvb2dsZUNvbm5lY3Rpb24oXG4gIGNsaWVudDogQ293b3JrZXJDbGllbnQsXG4gIGFjY291bnQ6IHN0cmluZyxcbiAgY2FwYWJpbGl0eTogXCJlbWFpbFwiIHwgXCJjYWxlbmRhclwiIHwgXCJkcml2ZVwiIHwgXCJlbWFpbF9yZWFkXCIgfCBcImNhbGVuZGFyX3JlYWRcIixcbikge1xuICBjb25zdCByZXN1bHQgPSBhd2FpdCBjbGllbnQuY29ubmVjdEdvb2dsZShjYXBhYmlsaXR5KTtcbiAgY29uc3QgdXJsID0gZ29vZ2xlQXV0aG9yaXphdGlvblVSTChcbiAgICByZXN1bHQuYXV0aG9yaXphdGlvbl91cmwsXG4gICAgcmVzdWx0LnN0YXRlLFxuICAgIHdpbmRvdy5sb2NhdGlvbi5vcmlnaW4sXG4gICk7XG4gIHRyeSB7XG4gICAgc2Vzc2lvblN0b3JhZ2Uuc2V0SXRlbShcbiAgICAgIHN0b3JhZ2VLZXksXG4gICAgICBKU09OLnN0cmluZ2lmeSh7IHN0YXRlOiByZXN1bHQuc3RhdGUsIGFjY291bnQgfSksXG4gICAgKTtcbiAgfSBjYXRjaCB7XG4gICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFxuICAgICAgXCJBbGxvdyBzZXNzaW9uIHN0b3JhZ2UgaW4gdGhpcyB0YWIgdG8gY29ubmVjdCBHb29nbGUgc2VjdXJlbHkuXCIsXG4gICAgKTtcbiAgfVxuICB3aW5kb3cubG9jYXRpb24uYXNzaWduKHVybCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBmaW5pc2hHb29nbGVDYWxsYmFjayhcbiAgY2xpZW50OiBDb3dvcmtlckNsaWVudCxcbiAgYWNjb3VudDogc3RyaW5nLFxuKTogUHJvbWlzZTxzdHJpbmcgfCBudWxsPiB7XG4gIGlmICghY2FsbGJhY2spIHJldHVybiBQcm9taXNlLnJlc29sdmUobnVsbCk7XG4gIGlmIChjb21wbGV0aW9uKVxuICAgIHJldHVybiBjb21wbGV0aW9uLmFjY291bnQgPT09IGFjY291bnRcbiAgICAgID8gY29tcGxldGlvbi5wcm9taXNlXG4gICAgICA6IFByb21pc2UucmVzb2x2ZShudWxsKTtcbiAgY29uc3QgcHJvbWlzZSA9IChhc3luYyAoKSA9PiB7XG4gICAgbGV0IHNhdmVkO1xuICAgIHRyeSB7XG4gICAgICBzYXZlZCA9IEpTT04ucGFyc2Uoc2Vzc2lvblN0b3JhZ2UuZ2V0SXRlbShzdG9yYWdlS2V5KSA/PyBcIm51bGxcIik7XG4gICAgICBzZXNzaW9uU3RvcmFnZS5yZW1vdmVJdGVtKHN0b3JhZ2VLZXkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFxuICAgICAgICBcIlN0YXJ0IHRoZSBHb29nbGUgY29ubmVjdGlvbiBhZ2FpbiBpbiB0aGlzIHRhYi5cIixcbiAgICAgICk7XG4gICAgfVxuICAgIGlmIChcbiAgICAgICFzYXZlZCB8fFxuICAgICAgc2F2ZWQuYWNjb3VudCAhPT0gYWNjb3VudCB8fFxuICAgICAgc2F2ZWQuc3RhdGUgIT09IGNhbGxiYWNrLmdldChcInN0YXRlXCIpXG4gICAgKSB7XG4gICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICAgIFwiVGhpcyBjb25uZWN0aW9uIGJlbG9uZ3MgdG8gYW5vdGhlciBzZXNzaW9uLiBTdGFydCBhZ2FpbiBmcm9tIHlvdXIgd29ya3NwYWNlLlwiLFxuICAgICAgKTtcbiAgICB9XG4gICAgaWYgKGNhbGxiYWNrLmhhcyhcImVycm9yXCIpIHx8ICFjYWxsYmFjay5nZXQoXCJjb2RlXCIpKVxuICAgICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFxuICAgICAgICBcIkdvb2dsZSBjb25uZWN0aW9uIHdhcyBjYW5jZWxsZWQuIFlvdSBjYW4gY29ubmVjdCBhZ2FpbiB3aGVuIHJlYWR5LlwiLFxuICAgICAgKTtcbiAgICBjb25zdCBjb25uZWN0aW9uID0gYXdhaXQgY2xpZW50LmZpbmlzaEdvb2dsZShcbiAgICAgIGNhbGxiYWNrLmdldChcImNvZGVcIikhLFxuICAgICAgc2F2ZWQuc3RhdGUsXG4gICAgKTtcbiAgICBjYWxsYmFjay5kZWxldGUoXCJjb2RlXCIpO1xuICAgIHJldHVybiBgJHtjb25uZWN0aW9uLmVtYWlsfSBpcyBjb25uZWN0ZWQgZm9yICR7Y29ubmVjdGlvbi5jYXBhYmlsaXR5fS5gO1xuICB9KSgpO1xuICBjb21wbGV0aW9uID0geyBhY2NvdW50LCBwcm9taXNlIH07XG4gIHJldHVybiBwcm9taXNlO1xufVxuIiwgImltcG9ydCB0eXBlIHsgQ293b3JrZXJDbGllbnQgfSBmcm9tIFwiQHJ1a2gvY293b3JrZXItY2xpZW50XCI7XG5pbXBvcnQgeyBXb3Jrc3BhY2VFcnJvciB9IGZyb20gXCJAcnVraC9jb3dvcmtlci1jbGllbnRcIjtcblxuY29uc3Qgc3RvcmFnZUtleSA9IFwic2h1ZGRobzptaWNyb3NvZnQtY29ubmVjdFwiO1xuY29uc3QgaXNNaWNyb3NvZnRDYWxsYmFja1JvdXRlID1cbiAgdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJlxuICB3aW5kb3cubG9jYXRpb24ucGF0aG5hbWUgPT09IFwiL29hdXRoL21pY3Jvc29mdC9jYWxsYmFja1wiO1xuXG5jb25zdCBjYWxsYmFjayA9IGlzTWljcm9zb2Z0Q2FsbGJhY2tSb3V0ZVxuICA/IG5ldyBVUkxTZWFyY2hQYXJhbXMod2luZG93LmxvY2F0aW9uLnNlYXJjaClcbiAgOiBudWxsO1xuXG5pZiAoaXNNaWNyb3NvZnRDYWxsYmFja1JvdXRlKSB7XG4gIHdpbmRvdy5oaXN0b3J5LnJlcGxhY2VTdGF0ZShudWxsLCBcIlwiLCBcIi9cIik7XG59XG5cbmxldCBjb21wbGV0aW9uOiB7XG4gIGFjY291bnQ6IHN0cmluZztcbiAgcHJvbWlzZTogUHJvbWlzZTxzdHJpbmcgfCBudWxsPjtcbn0gfCBudWxsID0gbnVsbDtcblxuZXhwb3J0IGZ1bmN0aW9uIGhhc1BlbmRpbmdNaWNyb3NvZnRDYWxsYmFjaygpOiBib29sZWFuIHtcbiAgcmV0dXJuIGNhbGxiYWNrICE9PSBudWxsICYmIGNvbXBsZXRpb24gPT09IG51bGw7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBtaWNyb3NvZnRBdXRob3JpemF0aW9uVVJMKFxuICB2YWx1ZTogc3RyaW5nLFxuICBzdGF0ZTogc3RyaW5nLFxuICBvcmlnaW46IHN0cmluZyxcbik6IHN0cmluZyB7XG4gIGNvbnN0IHVybCA9IG5ldyBVUkwodmFsdWUpO1xuICBjb25zdCByZWRpcmVjdCA9IG5ldyBVUkwodXJsLnNlYXJjaFBhcmFtcy5nZXQoXCJyZWRpcmVjdF91cmlcIikgPz8gXCJcIik7XG4gIGNvbnN0IHRlbmFudFBhdGggPSAvXlxcL1tBLVphLXowLTkuLV17MSwyMDB9XFwvb2F1dGgyXFwvdjJcXC4wXFwvYXV0aG9yaXplJC87XG4gIGlmIChcbiAgICB1cmwucHJvdG9jb2wgIT09IFwiaHR0cHM6XCIgfHxcbiAgICB1cmwuaG9zdG5hbWUgIT09IFwibG9naW4ubWljcm9zb2Z0b25saW5lLmNvbVwiIHx8XG4gICAgIXRlbmFudFBhdGgudGVzdCh1cmwucGF0aG5hbWUpIHx8XG4gICAgdXJsLnVzZXJuYW1lIHx8XG4gICAgdXJsLnBhc3N3b3JkIHx8XG4gICAgdXJsLmhhc2ggfHxcbiAgICB1cmwuc2VhcmNoUGFyYW1zLmdldChcInN0YXRlXCIpICE9PSBzdGF0ZSB8fFxuICAgICEvXltBLVphLXowLTlfLV17NDN9JC8udGVzdChzdGF0ZSkgfHxcbiAgICByZWRpcmVjdC5vcmlnaW4gIT09IG9yaWdpbiB8fFxuICAgIHJlZGlyZWN0LnBhdGhuYW1lICE9PSBcIi9vYXV0aC9taWNyb3NvZnQvY2FsbGJhY2tcIiB8fFxuICAgIHJlZGlyZWN0LnNlYXJjaCB8fFxuICAgIHJlZGlyZWN0Lmhhc2hcbiAgKSB7XG4gICAgdGhyb3cgbmV3IFdvcmtzcGFjZUVycm9yKFxuICAgICAgXCJUaGUgTWljcm9zb2Z0IGNvbm5lY3Rpb24gcmVkaXJlY3QgaXMgbm90IGNvbmZpZ3VyZWQgZm9yIHRoaXMgc2l0ZS5cIixcbiAgICApO1xuICB9XG4gIHJldHVybiB1cmwuaHJlZjtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGJlZ2luTWljcm9zb2Z0Q29ubmVjdGlvbihcbiAgY2xpZW50OiBDb3dvcmtlckNsaWVudCxcbiAgYWNjb3VudDogc3RyaW5nLFxuICBjYXBhYmlsaXR5OiBcImVtYWlsXCIgfCBcImNhbGVuZGFyXCIgfCBcImVtYWlsX3JlYWRcIiB8IFwiY2FsZW5kYXJfcmVhZFwiLFxuKSB7XG4gIGNvbnN0IHJlc3VsdCA9IGF3YWl0IGNsaWVudC5jb25uZWN0TWljcm9zb2Z0KGNhcGFiaWxpdHkpO1xuICBjb25zdCB1cmwgPSBtaWNyb3NvZnRBdXRob3JpemF0aW9uVVJMKFxuICAgIHJlc3VsdC5hdXRob3JpemF0aW9uX3VybCxcbiAgICByZXN1bHQuc3RhdGUsXG4gICAgd2luZG93LmxvY2F0aW9uLm9yaWdpbixcbiAgKTtcbiAgdHJ5IHtcbiAgICBzZXNzaW9uU3RvcmFnZS5zZXRJdGVtKFxuICAgICAgc3RvcmFnZUtleSxcbiAgICAgIEpTT04uc3RyaW5naWZ5KHtcbiAgICAgICAgc3RhdGU6IHJlc3VsdC5zdGF0ZSxcbiAgICAgICAgYWNjb3VudCxcbiAgICAgIH0pLFxuICAgICk7XG4gIH0gY2F0Y2gge1xuICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcbiAgICAgIFwiQWxsb3cgc2Vzc2lvbiBzdG9yYWdlIGluIHRoaXMgdGFiIHRvIGNvbm5lY3QgTWljcm9zb2Z0IHNlY3VyZWx5LlwiLFxuICAgICk7XG4gIH1cbiAgd2luZG93LmxvY2F0aW9uLmFzc2lnbih1cmwpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZmluaXNoTWljcm9zb2Z0Q2FsbGJhY2soXG4gIGNsaWVudDogQ293b3JrZXJDbGllbnQsXG4gIGFjY291bnQ6IHN0cmluZyxcbik6IFByb21pc2U8c3RyaW5nIHwgbnVsbD4ge1xuICBpZiAoIWNhbGxiYWNrKSByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKG51bGwpO1xuICBpZiAoY29tcGxldGlvbikge1xuICAgIHJldHVybiBjb21wbGV0aW9uLmFjY291bnQgPT09IGFjY291bnRcbiAgICAgID8gY29tcGxldGlvbi5wcm9taXNlXG4gICAgICA6IFByb21pc2UucmVzb2x2ZShudWxsKTtcbiAgfVxuICBjb25zdCBwcm9taXNlID0gKGFzeW5jICgpID0+IHtcbiAgICBsZXQgc2F2ZWQ7XG4gICAgdHJ5IHtcbiAgICAgIHNhdmVkID0gSlNPTi5wYXJzZShzZXNzaW9uU3RvcmFnZS5nZXRJdGVtKHN0b3JhZ2VLZXkpID8/IFwibnVsbFwiKTtcbiAgICAgIHNlc3Npb25TdG9yYWdlLnJlbW92ZUl0ZW0oc3RvcmFnZUtleSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICAgIFwiU3RhcnQgdGhlIE1pY3Jvc29mdCBjb25uZWN0aW9uIGFnYWluIGluIHRoaXMgdGFiLlwiLFxuICAgICAgKTtcbiAgICB9XG4gICAgaWYgKFxuICAgICAgIXNhdmVkIHx8XG4gICAgICBzYXZlZC5hY2NvdW50ICE9PSBhY2NvdW50IHx8XG4gICAgICBzYXZlZC5zdGF0ZSAhPT0gY2FsbGJhY2suZ2V0KFwic3RhdGVcIilcbiAgICApIHtcbiAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcbiAgICAgICAgXCJUaGlzIE1pY3Jvc29mdCBjb25uZWN0aW9uIGJlbG9uZ3MgdG8gYW5vdGhlciBzZXNzaW9uLiBcIiArXG4gICAgICAgICAgXCJTdGFydCBhZ2FpbiBmcm9tIHlvdXIgd29ya3NwYWNlLlwiLFxuICAgICAgKTtcbiAgICB9XG4gICAgaWYgKGNhbGxiYWNrLmhhcyhcImVycm9yXCIpIHx8ICFjYWxsYmFjay5nZXQoXCJjb2RlXCIpKSB7XG4gICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICAgIFwiTWljcm9zb2Z0IGNvbm5lY3Rpb24gd2FzIGNhbmNlbGxlZC4gXCIgK1xuICAgICAgICAgIFwiWW91IGNhbiBjb25uZWN0IGFnYWluIHdoZW4gcmVhZHkuXCIsXG4gICAgICApO1xuICAgIH1cbiAgICBjb25zdCBjb25uZWN0aW9uID0gYXdhaXQgY2xpZW50LmZpbmlzaE1pY3Jvc29mdChcbiAgICAgIGNhbGxiYWNrLmdldChcImNvZGVcIikhLFxuICAgICAgc2F2ZWQuc3RhdGUsXG4gICAgKTtcbiAgICBjYWxsYmFjay5kZWxldGUoXCJjb2RlXCIpO1xuICAgIHJldHVybiAoXG4gICAgICBjb25uZWN0aW9uLmVtYWlsICtcbiAgICAgIFwiIGlzIGNvbm5lY3RlZCB0byBNaWNyb3NvZnQgZm9yIFwiICtcbiAgICAgIGNvbm5lY3Rpb24uY2FwYWJpbGl0eSArXG4gICAgICBcIi5cIlxuICAgICk7XG4gIH0pKCk7XG4gIGNvbXBsZXRpb24gPSB7IGFjY291bnQsIHByb21pc2UgfTtcbiAgcmV0dXJuIHByb21pc2U7XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBDb3dvcmtlckNsaWVudCB9IGZyb20gXCJAcnVraC9jb3dvcmtlci1jbGllbnRcIjtcbmltcG9ydCB7IFdvcmtzcGFjZUVycm9yIH0gZnJvbSBcIkBydWtoL2Nvd29ya2VyLWNsaWVudFwiO1xuXG5jb25zdCBzdG9yYWdlS2V5ID0gXCJzaHVkZGhvOmxpbmtlZGluLWNvbm5lY3RcIjtcbmNvbnN0IGlzTGlua2VkSW5DYWxsYmFja1JvdXRlID1cbiAgdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJlxuICB3aW5kb3cubG9jYXRpb24ucGF0aG5hbWUgPT09IFwiL29hdXRoL2xpbmtlZGluL2NhbGxiYWNrXCI7XG5cbmNvbnN0IGNhbGxiYWNrID0gaXNMaW5rZWRJbkNhbGxiYWNrUm91dGVcbiAgPyBuZXcgVVJMU2VhcmNoUGFyYW1zKHdpbmRvdy5sb2NhdGlvbi5zZWFyY2gpXG4gIDogbnVsbDtcblxuaWYgKGlzTGlua2VkSW5DYWxsYmFja1JvdXRlKSB7XG4gIHdpbmRvdy5oaXN0b3J5LnJlcGxhY2VTdGF0ZShudWxsLCBcIlwiLCBcIi9cIik7XG59XG5cbmxldCBjb21wbGV0aW9uOiB7XG4gIGFjY291bnQ6IHN0cmluZztcbiAgcHJvbWlzZTogUHJvbWlzZTxzdHJpbmcgfCBudWxsPjtcbn0gfCBudWxsID0gbnVsbDtcblxuZXhwb3J0IGZ1bmN0aW9uIGhhc1BlbmRpbmdMaW5rZWRJbkNhbGxiYWNrKCk6IGJvb2xlYW4ge1xuICByZXR1cm4gY2FsbGJhY2sgIT09IG51bGwgJiYgY29tcGxldGlvbiA9PT0gbnVsbDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGxpbmtlZEluQXV0aG9yaXphdGlvblVSTChcbiAgdmFsdWU6IHN0cmluZyxcbiAgc3RhdGU6IHN0cmluZyxcbiAgb3JpZ2luOiBzdHJpbmcsXG4pOiBzdHJpbmcge1xuICBjb25zdCB1cmwgPSBuZXcgVVJMKHZhbHVlKTtcbiAgY29uc3QgcmVkaXJlY3QgPSBuZXcgVVJMKHVybC5zZWFyY2hQYXJhbXMuZ2V0KFwicmVkaXJlY3RfdXJpXCIpID8/IFwiXCIpO1xuICBpZiAoXG4gICAgdXJsLnByb3RvY29sICE9PSBcImh0dHBzOlwiIHx8XG4gICAgdXJsLmhvc3RuYW1lICE9PSBcInd3dy5saW5rZWRpbi5jb21cIiB8fFxuICAgIHVybC5wYXRobmFtZSAhPT0gXCIvb2F1dGgvdjIvYXV0aG9yaXphdGlvblwiIHx8XG4gICAgdXJsLnVzZXJuYW1lIHx8XG4gICAgdXJsLnBhc3N3b3JkIHx8XG4gICAgdXJsLmhhc2ggfHxcbiAgICB1cmwuc2VhcmNoUGFyYW1zLmdldChcInN0YXRlXCIpICE9PSBzdGF0ZSB8fFxuICAgICEvXltBLVphLXowLTlfLV17NDN9JC8udGVzdChzdGF0ZSkgfHxcbiAgICByZWRpcmVjdC5vcmlnaW4gIT09IG9yaWdpbiB8fFxuICAgIHJlZGlyZWN0LnBhdGhuYW1lICE9PSBcIi9vYXV0aC9saW5rZWRpbi9jYWxsYmFja1wiIHx8XG4gICAgcmVkaXJlY3Quc2VhcmNoIHx8XG4gICAgcmVkaXJlY3QuaGFzaFxuICApIHtcbiAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICBcIlRoZSBMaW5rZWRJbiBjb25uZWN0aW9uIHJlZGlyZWN0IGlzIG5vdCBjb25maWd1cmVkIGZvciB0aGlzIHNpdGUuXCIsXG4gICAgKTtcbiAgfVxuICByZXR1cm4gdXJsLmhyZWY7XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBiZWdpbkxpbmtlZEluQ29ubmVjdGlvbihcbiAgY2xpZW50OiBDb3dvcmtlckNsaWVudCxcbiAgYWNjb3VudDogc3RyaW5nLFxuKSB7XG4gIGNvbnN0IHJlc3VsdCA9IGF3YWl0IGNsaWVudC5jb25uZWN0TGlua2VkSW4oKTtcbiAgY29uc3QgdXJsID0gbGlua2VkSW5BdXRob3JpemF0aW9uVVJMKFxuICAgIHJlc3VsdC5hdXRob3JpemF0aW9uX3VybCxcbiAgICByZXN1bHQuc3RhdGUsXG4gICAgd2luZG93LmxvY2F0aW9uLm9yaWdpbixcbiAgKTtcbiAgdHJ5IHtcbiAgICBzZXNzaW9uU3RvcmFnZS5zZXRJdGVtKFxuICAgICAgc3RvcmFnZUtleSxcbiAgICAgIEpTT04uc3RyaW5naWZ5KHsgc3RhdGU6IHJlc3VsdC5zdGF0ZSwgYWNjb3VudCB9KSxcbiAgICApO1xuICB9IGNhdGNoIHtcbiAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICBcIkFsbG93IHNlc3Npb24gc3RvcmFnZSBpbiB0aGlzIHRhYiB0byBjb25uZWN0IExpbmtlZEluIHNlY3VyZWx5LlwiLFxuICAgICk7XG4gIH1cbiAgd2luZG93LmxvY2F0aW9uLmFzc2lnbih1cmwpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZmluaXNoTGlua2VkSW5DYWxsYmFjayhcbiAgY2xpZW50OiBDb3dvcmtlckNsaWVudCxcbiAgYWNjb3VudDogc3RyaW5nLFxuKTogUHJvbWlzZTxzdHJpbmcgfCBudWxsPiB7XG4gIGlmICghY2FsbGJhY2spIHJldHVybiBQcm9taXNlLnJlc29sdmUobnVsbCk7XG4gIGlmIChjb21wbGV0aW9uKSB7XG4gICAgcmV0dXJuIGNvbXBsZXRpb24uYWNjb3VudCA9PT0gYWNjb3VudFxuICAgICAgPyBjb21wbGV0aW9uLnByb21pc2VcbiAgICAgIDogUHJvbWlzZS5yZXNvbHZlKG51bGwpO1xuICB9XG4gIGNvbnN0IHByb21pc2UgPSAoYXN5bmMgKCkgPT4ge1xuICAgIGxldCBzYXZlZDtcbiAgICB0cnkge1xuICAgICAgc2F2ZWQgPSBKU09OLnBhcnNlKHNlc3Npb25TdG9yYWdlLmdldEl0ZW0oc3RvcmFnZUtleSkgPz8gXCJudWxsXCIpO1xuICAgICAgc2Vzc2lvblN0b3JhZ2UucmVtb3ZlSXRlbShzdG9yYWdlS2V5KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHRocm93IG5ldyBXb3Jrc3BhY2VFcnJvcihcbiAgICAgICAgXCJTdGFydCB0aGUgTGlua2VkSW4gY29ubmVjdGlvbiBhZ2FpbiBpbiB0aGlzIHRhYi5cIixcbiAgICAgICk7XG4gICAgfVxuICAgIGlmIChcbiAgICAgICFzYXZlZCB8fFxuICAgICAgc2F2ZWQuYWNjb3VudCAhPT0gYWNjb3VudCB8fFxuICAgICAgc2F2ZWQuc3RhdGUgIT09IGNhbGxiYWNrLmdldChcInN0YXRlXCIpXG4gICAgKSB7XG4gICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICAgIFwiVGhpcyBMaW5rZWRJbiBjb25uZWN0aW9uIGJlbG9uZ3MgdG8gYW5vdGhlciBzZXNzaW9uLiBcIiArXG4gICAgICAgICAgXCJTdGFydCBhZ2FpbiBmcm9tIHlvdXIgd29ya3NwYWNlLlwiLFxuICAgICAgKTtcbiAgICB9XG4gICAgaWYgKGNhbGxiYWNrLmhhcyhcImVycm9yXCIpIHx8ICFjYWxsYmFjay5nZXQoXCJjb2RlXCIpKSB7XG4gICAgICB0aHJvdyBuZXcgV29ya3NwYWNlRXJyb3IoXG4gICAgICAgIFwiTGlua2VkSW4gY29ubmVjdGlvbiB3YXMgY2FuY2VsbGVkLiBZb3UgY2FuIGNvbm5lY3QgYWdhaW4gd2hlbiByZWFkeS5cIixcbiAgICAgICk7XG4gICAgfVxuICAgIGF3YWl0IGNsaWVudC5maW5pc2hMaW5rZWRJbihjYWxsYmFjay5nZXQoXCJjb2RlXCIpISwgc2F2ZWQuc3RhdGUpO1xuICAgIGNhbGxiYWNrLmRlbGV0ZShcImNvZGVcIik7XG4gICAgcmV0dXJuIFwiWW91ciBMaW5rZWRJbiBtZW1iZXIgYWNjb3VudCBpcyBjb25uZWN0ZWQgZm9yIGFwcHJvdmVkIHB1Ymxpc2hpbmcuXCI7XG4gIH0pKCk7XG4gIGNvbXBsZXRpb24gPSB7IGFjY291bnQsIHByb21pc2UgfTtcbiAgcmV0dXJuIHByb21pc2U7XG59XG4iXSwKICAibWFwcGluZ3MiOiAiO0FBQUEsT0FBTyxVQUFVO0FBQ2pCLE9BQU8sWUFBWTs7O0FDRFosSUFBTSw2QkFBNkI7QUFLbkMsSUFBTSxvQkFBTixjQUFnQyxNQUFNO0FBQUEsRUFDbEMsV0FBVztBQUFBLEVBQ1g7QUFBQSxFQUVULFlBQVksV0FBbUI7QUFDN0IsVUFBTSxrRUFBa0U7QUFDeEUsU0FBSyxPQUFPO0FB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
