var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// ../../packages/http/src/fetchWithTimeout.ts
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
var DEFAULT_REQUEST_TIMEOUT_MS, FetchTimeoutError;
var init_fetchWithTimeout = __esm({
  "../../packages/http/src/fetchWithTimeout.ts"() {
    "use strict";
    DEFAULT_REQUEST_TIMEOUT_MS = 15e3;
    FetchTimeoutError = class extends Error {
      friendly = true;
      timeoutMs;
      constructor(timeoutMs) {
        super("Request timed out. Please try again or check backend deployment.");
        this.name = "FetchTimeoutError";
        this.timeoutMs = timeoutMs;
      }
    };
  }
});

// ../../packages/coworker-client/src/transport.ts
function trustedBase(base) {
  if (base === "" || base === "/backend") return base;
  const value = new URL(base);
  if (value.protocol !== "https:" && !(value.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(value.hostname)) || value.username || value.password || value.search || value.hash) {
    throw new Error("Workspace API must use a configured HTTPS origin.");
  }
  return value.href.replace(/\/$/, "");
}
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
var transportKey, WorkspaceError, WorkspaceTransport;
var init_transport = __esm({
  "../../packages/coworker-client/src/transport.ts"() {
    "use strict";
    init_fetchWithTimeout();
    transportKey = Symbol("Coworker API transport");
    WorkspaceError = class extends Error {
      constructor(message, status = 0, code) {
        super(message);
        this.status = status;
        this.code = code;
      }
    };
    WorkspaceTransport = class {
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
  }
});

// ../../packages/coworker-client/src/endpoints/workspace.ts
var workspaceEndpoints;
var init_workspace = __esm({
  "../../packages/coworker-client/src/endpoints/workspace.ts"() {
    "use strict";
    init_transport();
    workspaceEndpoints = {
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
  }
});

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
var init_conversation_reply_stream = __esm({
  "../../packages/coworker-client/src/endpoints/conversation-reply-stream.ts"() {
    "use strict";
    init_transport();
  }
});

// ../../packages/coworker-client/src/validation.ts
var identifier, digestIdentifier, codeReviewRequestKey;
var init_validation = __esm({
  "../../packages/coworker-client/src/validation.ts"() {
    "use strict";
    init_transport();
    identifier = (value) => {
      if (!/^[a-f0-9-]{36}$/i.test(value))
        throw new WorkspaceError("This workspace item is invalid.");
      return value;
    };
    digestIdentifier = (value) => {
      if (!/^[a-f0-9]{64}$/.test(value))
        throw new WorkspaceError("This suggestion is invalid.");
      return value;
    };
    codeReviewRequestKey = (value) => {
      if (!/^[A-Za-z0-9_.:-]{8,110}$/.test(value))
        throw new WorkspaceError("The model review request key is invalid.");
      return value;
    };
  }
});

// ../../packages/coworker-client/src/endpoints/conversations.ts
var conversationsEndpoints;
var init_conversations = __esm({
  "../../packages/coworker-client/src/endpoints/conversations.ts"() {
    "use strict";
    init_conversation_reply_stream();
    init_transport();
    init_validation();
    conversationsEndpoints = {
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
  }
});

// ../../packages/coworker-client/src/endpoints/projects.ts
var projectsEndpoints;
var init_projects = __esm({
  "../../packages/coworker-client/src/endpoints/projects.ts"() {
    "use strict";
    init_transport();
    init_validation();
    projectsEndpoints = {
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
  }
});

// ../../packages/coworker-client/src/endpoints/fly.ts
var flyEndpoints;
var init_fly = __esm({
  "../../packages/coworker-client/src/endpoints/fly.ts"() {
    "use strict";
    init_transport();
    init_validation();
    flyEndpoints = {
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
  }
});

// ../../packages/coworker-client/src/endpoints/github.ts
var githubEndpoints;
var init_github = __esm({
  "../../packages/coworker-client/src/endpoints/github.ts"() {
    "use strict";
    init_transport();
    init_validation();
    githubEndpoints = {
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
  }
});

// ../../packages/coworker-client/src/endpoints/connections.ts
var connectionsEndpoints;
var init_connections = __esm({
  "../../packages/coworker-client/src/endpoints/connections.ts"() {
    "use strict";
    init_transport();
    init_validation();
    connectionsEndpoints = {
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
  }
});

// ../../packages/coworker-client/src/endpoints/browser.ts
var browserEndpoints;
var init_browser = __esm({
  "../../packages/coworker-client/src/endpoints/browser.ts"() {
    "use strict";
    init_transport();
    init_validation();
    browserEndpoints = {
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
  }
});

// ../../packages/coworker-client/src/endpoints/sandbox.ts
var sandboxEndpoints;
var init_sandbox = __esm({
  "../../packages/coworker-client/src/endpoints/sandbox.ts"() {
    "use strict";
    init_transport();
    init_validation();
    sandboxEndpoints = {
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
  }
});

// ../../packages/coworker-client/src/endpoints/actions.ts
var actionsEndpoints;
var init_actions = __esm({
  "../../packages/coworker-client/src/endpoints/actions.ts"() {
    "use strict";
    init_transport();
    init_validation();
    actionsEndpoints = {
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
  }
});

// ../../packages/coworker-client/src/endpoints/transactions.ts
var transactionsEndpoints;
var init_transactions = __esm({
  "../../packages/coworker-client/src/endpoints/transactions.ts"() {
    "use strict";
    init_transport();
    init_validation();
    transactionsEndpoints = {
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
  }
});

// ../../packages/coworker-client/src/endpoints/negotiations.ts
var negotiationsEndpoints;
var init_negotiations = __esm({
  "../../packages/coworker-client/src/endpoints/negotiations.ts"() {
    "use strict";
    init_transport();
    init_validation();
    negotiationsEndpoints = {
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
  }
});

// ../../packages/coworker-client/src/endpoints/goals.ts
var goalsEndpoints;
var init_goals = __esm({
  "../../packages/coworker-client/src/endpoints/goals.ts"() {
    "use strict";
    init_transport();
    init_validation();
    goalsEndpoints = {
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
  }
});

// ../../packages/coworker-client/src/endpoints/automations.ts
var automationsEndpoints;
var init_automations = __esm({
  "../../packages/coworker-client/src/endpoints/automations.ts"() {
    "use strict";
    init_transport();
    init_validation();
    automationsEndpoints = {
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
  }
});

// ../../packages/coworker-client/src/endpoints/notifications.ts
var notificationsEndpoints;
var init_notifications = __esm({
  "../../packages/coworker-client/src/endpoints/notifications.ts"() {
    "use strict";
    init_transport();
    init_validation();
    notificationsEndpoints = {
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
  }
});

// ../../packages/coworker-client/src/endpoints/memory.ts
var memoryEndpoints;
var init_memory = __esm({
  "../../packages/coworker-client/src/endpoints/memory.ts"() {
    "use strict";
    init_transport();
    init_validation();
    memoryEndpoints = {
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
  }
});

// ../../packages/coworker-client/src/endpoints/agents.ts
var agentsEndpoints;
var init_agents = __esm({
  "../../packages/coworker-client/src/endpoints/agents.ts"() {
    "use strict";
    init_transport();
    init_validation();
    agentsEndpoints = {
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
  }
});

// ../../packages/coworker-client/src/endpoints/documents.ts
function isTextArtifact(artifact) {
  const mime = artifact.content_type.split(";")[0]?.trim().toLowerCase();
  const extension = artifact.filename.toLowerCase().split(".").pop() ?? "";
  return TEXT_ARTIFACT_TYPES.has(mime ?? "") && ["txt", "md", "markdown"].includes(extension);
}
var TEXT_ARTIFACT_TYPES, MAX_TEXT_ARTIFACT_BYTES, MAX_SOURCE_DOCUMENT_BYTES, documentsEndpoints;
var init_documents = __esm({
  "../../packages/coworker-client/src/endpoints/documents.ts"() {
    "use strict";
    init_transport();
    init_validation();
    TEXT_ARTIFACT_TYPES = /* @__PURE__ */ new Set(["text/plain", "text/markdown"]);
    MAX_TEXT_ARTIFACT_BYTES = 1024 * 1024;
    MAX_SOURCE_DOCUMENT_BYTES = 8 * 1024 * 1024;
    documentsEndpoints = {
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
  }
});

// ../../packages/coworker-client/src/endpoints/tasks.ts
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
var terminal, tasksEndpoints;
var init_tasks = __esm({
  "../../packages/coworker-client/src/endpoints/tasks.ts"() {
    "use strict";
    init_transport();
    init_validation();
    terminal = (state) => ["completed", "needs_input", "failed", "cancelled"].includes(state);
    tasksEndpoints = {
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
  }
});

// ../../packages/coworker-client/src/client.ts
var CoworkerClient, endpoints;
var init_client = __esm({
  "../../packages/coworker-client/src/client.ts"() {
    "use strict";
    init_workspace();
    init_conversations();
    init_projects();
    init_fly();
    init_github();
    init_connections();
    init_browser();
    init_sandbox();
    init_actions();
    init_transactions();
    init_negotiations();
    init_goals();
    init_automations();
    init_notifications();
    init_memory();
    init_agents();
    init_documents();
    init_tasks();
    init_transport();
    init_documents();
    init_tasks();
    init_transport();
    init_validation();
    CoworkerClient = class {
      [transportKey];
      constructor(base, getToken) {
        this[transportKey] = new WorkspaceTransport(base, getToken);
      }
    };
    endpoints = {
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
  }
});

// ../../packages/coworker-client/src/index.ts
var init_src = __esm({
  "../../packages/coworker-client/src/index.ts"() {
    "use strict";
    init_client();
  }
});

// ../../packages/coworker-ui/src/googleCallback.ts
var googleCallback_exports = {};
__export(googleCallback_exports, {
  beginGoogleConnection: () => beginGoogleConnection,
  finishGoogleCallback: () => finishGoogleCallback,
  googleAuthorizationURL: () => googleAuthorizationURL,
  hasPendingGoogleCallback: () => hasPendingGoogleCallback
});
function hasPendingGoogleCallback() {
  return callback !== null && completion === null;
}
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
async function beginGoogleConnection(client, account, capability) {
  const result = await client.connectGoogle(capability);
  const url = googleAuthorizationURL(
    result.authorization_url,
    result.state,
    window.location.origin
  );
  try {
    sessionStorage.setItem(
      storageKey,
      JSON.stringify({ state: result.state, account })
    );
  } catch {
    throw new WorkspaceError(
      "Allow session storage in this tab to connect Google securely."
    );
  }
  window.location.assign(url);
}
function finishGoogleCallback(client, account) {
  if (!callback) return Promise.resolve(null);
  if (completion)
    return completion.account === account ? completion.promise : Promise.resolve(null);
  const promise = (async () => {
    let saved;
    try {
      saved = JSON.parse(sessionStorage.getItem(storageKey) ?? "null");
      sessionStorage.removeItem(storageKey);
    } catch {
      throw new WorkspaceError(
        "Start the Google connection again in this tab."
      );
    }
    if (!saved || saved.account !== account || saved.state !== callback.get("state")) {
      throw new WorkspaceError(
        "This connection belongs to another session. Start again from your workspace."
      );
    }
    if (callback.has("error") || !callback.get("code"))
      throw new WorkspaceError(
        "Google connection was cancelled. You can connect again when ready."
      );
    const connection = await client.finishGoogle(
      callback.get("code"),
      saved.state
    );
    callback.delete("code");
    return `${connection.email} is connected for ${connection.capability}.`;
  })();
  completion = { account, promise };
  return promise;
}
var storageKey, isGoogleCallbackRoute, callback, completion;
var init_googleCallback = __esm({
  "../../packages/coworker-ui/src/googleCallback.ts"() {
    "use strict";
    init_src();
    storageKey = "shuddho:google-connect";
    isGoogleCallbackRoute = typeof window !== "undefined" && window.location.pathname === "/oauth/google/callback";
    callback = isGoogleCallbackRoute ? new URLSearchParams(window.location.search) : null;
    if (isGoogleCallbackRoute) window.history.replaceState(null, "", "/");
    completion = null;
  }
});

// ../../packages/coworker-ui/src/microsoftCallback.ts
var microsoftCallback_exports = {};
__export(microsoftCallback_exports, {
  beginMicrosoftConnection: () => beginMicrosoftConnection,
  finishMicrosoftCallback: () => finishMicrosoftCallback,
  hasPendingMicrosoftCallback: () => hasPendingMicrosoftCallback,
  microsoftAuthorizationURL: () => microsoftAuthorizationURL
});
function hasPendingMicrosoftCallback() {
  return callback2 !== null && completion2 === null;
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
async function beginMicrosoftConnection(client, account, capability) {
  const result = await client.connectMicrosoft(capability);
  const url = microsoftAuthorizationURL(
    result.authorization_url,
    result.state,
    window.location.origin
  );
  try {
    sessionStorage.setItem(
      storageKey2,
      JSON.stringify({
        state: result.state,
        account
      })
    );
  } catch {
    throw new WorkspaceError(
      "Allow session storage in this tab to connect Microsoft securely."
    );
  }
  window.location.assign(url);
}
function finishMicrosoftCallback(client, account) {
  if (!callback2) return Promise.resolve(null);
  if (completion2) {
    return completion2.account === account ? completion2.promise : Promise.resolve(null);
  }
  const promise = (async () => {
    let saved;
    try {
      saved = JSON.parse(sessionStorage.getItem(storageKey2) ?? "null");
      sessionStorage.removeItem(storageKey2);
    } catch {
      throw new WorkspaceError(
        "Start the Microsoft connection again in this tab."
      );
    }
    if (!saved || saved.account !== account || saved.state !== callback2.get("state")) {
      throw new WorkspaceError(
        "This Microsoft connection belongs to another session. Start again from your workspace."
      );
    }
    if (callback2.has("error") || !callback2.get("code")) {
      throw new WorkspaceError(
        "Microsoft connection was cancelled. You can connect again when ready."
      );
    }
    const connection = await client.finishMicrosoft(
      callback2.get("code"),
      saved.state
    );
    callback2.delete("code");
    return connection.email + " is connected to Microsoft for " + connection.capability + ".";
  })();
  completion2 = { account, promise };
  return promise;
}
var storageKey2, isMicrosoftCallbackRoute, callback2, completion2;
var init_microsoftCallback = __esm({
  "../../packages/coworker-ui/src/microsoftCallback.ts"() {
    "use strict";
    init_src();
    storageKey2 = "shuddho:microsoft-connect";
    isMicrosoftCallbackRoute = typeof window !== "undefined" && window.location.pathname === "/oauth/microsoft/callback";
    callback2 = isMicrosoftCallbackRoute ? new URLSearchParams(window.location.search) : null;
    if (isMicrosoftCallbackRoute) {
      window.history.replaceState(null, "", "/");
    }
    completion2 = null;
  }
});

// ../../packages/coworker-ui/src/linkedinCallback.ts
var linkedinCallback_exports = {};
__export(linkedinCallback_exports, {
  beginLinkedInConnection: () => beginLinkedInConnection,
  finishLinkedInCallback: () => finishLinkedInCallback,
  hasPendingLinkedInCallback: () => hasPendingLinkedInCallback,
  linkedInAuthorizationURL: () => linkedInAuthorizationURL
});
function hasPendingLinkedInCallback() {
  return callback3 !== null && completion3 === null;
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
async function beginLinkedInConnection(client, account) {
  const result = await client.connectLinkedIn();
  const url = linkedInAuthorizationURL(
    result.authorization_url,
    result.state,
    window.location.origin
  );
  try {
    sessionStorage.setItem(
      storageKey3,
      JSON.stringify({ state: result.state, account })
    );
  } catch {
    throw new WorkspaceError(
      "Allow session storage in this tab to connect LinkedIn securely."
    );
  }
  window.location.assign(url);
}
function finishLinkedInCallback(client, account) {
  if (!callback3) return Promise.resolve(null);
  if (completion3) {
    return completion3.account === account ? completion3.promise : Promise.resolve(null);
  }
  const promise = (async () => {
    let saved;
    try {
      saved = JSON.parse(sessionStorage.getItem(storageKey3) ?? "null");
      sessionStorage.removeItem(storageKey3);
    } catch {
      throw new WorkspaceError(
        "Start the LinkedIn connection again in this tab."
      );
    }
    if (!saved || saved.account !== account || saved.state !== callback3.get("state")) {
      throw new WorkspaceError(
        "This LinkedIn connection belongs to another session. Start again from your workspace."
      );
    }
    if (callback3.has("error") || !callback3.get("code")) {
      throw new WorkspaceError(
        "LinkedIn connection was cancelled. You can connect again when ready."
      );
    }
    await client.finishLinkedIn(callback3.get("code"), saved.state);
    callback3.delete("code");
    return "Your LinkedIn member account is connected for approved publishing.";
  })();
  completion3 = { account, promise };
  return promise;
}
var storageKey3, isLinkedInCallbackRoute, callback3, completion3;
var init_linkedinCallback = __esm({
  "../../packages/coworker-ui/src/linkedinCallback.ts"() {
    "use strict";
    init_src();
    storageKey3 = "shuddho:linkedin-connect";
    isLinkedInCallbackRoute = typeof window !== "undefined" && window.location.pathname === "/oauth/linkedin/callback";
    callback3 = isLinkedInCallbackRoute ? new URLSearchParams(window.location.search) : null;
    if (isLinkedInCallbackRoute) {
      window.history.replaceState(null, "", "/");
    }
    completion3 = null;
  }
});

// ../../packages/coworker-ui/src/appNavigation.test.tsx
import assert from "node:assert/strict";
import test from "node:test";
import { act, create } from "react-test-renderer";
import { MemoryRouter, Route, Routes, useLocation as useLocation2 } from "react-router";

// ../../packages/coworker-ui/src/appNavigation.tsx
import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef
} from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useNavigationType
} from "react-router";

// ../../packages/coworker-ui/src/coworkerHistory.ts
var ownedPaths = null;
function bindOwnedPaths(paths) {
  ownedPaths = paths;
}
function isOwnedAppPath(href, owned) {
  let pathname = href;
  try {
    const url = new URL(href, "http://rukh.local");
    pathname = url.pathname;
  } catch {
    pathname = href.split(/[?#]/, 1)[0] ?? "/";
  }
  const path = pathname.replace(/\/+$/, "") || "/";
  return owned.some((item) => {
    if (item.endsWith("/*")) {
      const base = item.slice(0, -2) || "/";
      return path === base || path.startsWith(`${base}/`);
    }
    return path === item;
  });
}

// ../../packages/coworker-ui/src/appNavigation.tsx
import { jsx } from "react/jsx-runtime";
var COWORKER_APP_PATHS = [
  "/",
  "/coworker/*",
  "/fly",
  "/oauth/google/callback",
  "/oauth/microsoft/callback",
  "/oauth/linkedin/callback"
];
var WEB_APP_PATHS = [
  ...COWORKER_APP_PATHS,
  "/workspaces/*",
  "/writing"
];
var WRITING_APP_PATHS = ["/", "/writing"];
var OwnedPathsContext = createContext(null);
function AppRouteOwner({
  paths,
  children
}) {
  useLayoutEffect(() => {
    bindOwnedPaths(paths);
    return () => bindOwnedPaths(null);
  }, [paths]);
  return /* @__PURE__ */ jsx(OwnedPathsContext.Provider, { value: paths, children });
}
function AppLink({
  href,
  ...props
}) {
  const owned = useContext(OwnedPathsContext);
  const external = typeof window !== "undefined" && (() => {
    try {
      return new URL(href, window.location.origin).origin !== window.location.origin;
    } catch {
      return true;
    }
  })();
  if (owned && !external && isOwnedAppPath(href, owned)) {
    return /* @__PURE__ */ jsx(Link, { to: href, ...props });
  }
  return /* @__PURE__ */ jsx("a", { href, ...props });
}

// ../../packages/coworker-ui/src/oauthCallbacks.ts
var captured = false;
function isProviderCallbackPath(pathname) {
  return pathname === "/oauth/google/callback" || pathname === "/oauth/microsoft/callback" || pathname === "/oauth/linkedin/callback";
}
async function captureProviderCallback() {
  if (typeof window === "undefined") return false;
  const pathname = window.location.pathname;
  if (pathname === "/oauth/google/callback") await Promise.resolve().then(() => (init_googleCallback(), googleCallback_exports));
  else if (pathname === "/oauth/microsoft/callback") {
    await Promise.resolve().then(() => (init_microsoftCallback(), microsoftCallback_exports));
  } else if (pathname === "/oauth/linkedin/callback") {
    await Promise.resolve().then(() => (init_linkedinCallback(), linkedinCallback_exports));
  } else return false;
  captured = true;
  return true;
}

// ../../packages/coworker-ui/src/appNavigation.test.tsx
import { jsx as jsx2, jsxs } from "react/jsx-runtime";
test("a web callback is stripped before the router reads it", async () => {
  const location = {
    pathname: "/oauth/google/callback",
    search: "?code=one-time&state=abc",
    hash: "",
    origin: "http://127.0.0.1",
    href: "http://127.0.0.1/oauth/google/callback?code=one-time&state=abc"
  };
  const previous = globalThis.window;
  Object.assign(globalThis, {
    window: {
      location,
      history: {
        replaceState(_state, _title, url) {
          const next = new URL(url, location.origin);
          location.pathname = next.pathname;
          location.search = next.search;
          location.hash = next.hash;
          location.href = next.toString();
        }
      }
    }
  });
  try {
    assert.equal(isProviderCallbackPath(location.pathname), true);
    assert.equal(await captureProviderCallback(), true);
    assert.equal(location.pathname, "/");
    assert.equal(location.search, "");
    const { hasPendingGoogleCallback: hasPendingGoogleCallback2 } = await Promise.resolve().then(() => (init_googleCallback(), googleCallback_exports));
    assert.equal(hasPendingGoogleCallback2(), true);
  } finally {
    Object.assign(globalThis, { window: previous });
  }
});
test("each application owns only its own routes", () => {
  assert.equal(isOwnedAppPath("/coworker?view=projects", WEB_APP_PATHS), true);
  assert.equal(isOwnedAppPath("/workspaces/team", WEB_APP_PATHS), true);
  assert.equal(isOwnedAppPath("/editor", WEB_APP_PATHS), false);
  assert.equal(isOwnedAppPath("/oauth/google/callback", WEB_APP_PATHS), true);
  assert.equal(isOwnedAppPath("/coworker", WRITING_APP_PATHS), false);
  assert.equal(isOwnedAppPath("/writing", WRITING_APP_PATHS), true);
});
function LocationProbe() {
  const location = useLocation2();
  return /* @__PURE__ */ jsx2("span", { children: location.pathname + location.search });
}
test("an owned link changes history without assigning the document", async () => {
  let renderer;
  await act(async () => {
    renderer = create(
      /* @__PURE__ */ jsx2(MemoryRouter, { initialEntries: ["/workspaces"], children: /* @__PURE__ */ jsxs(AppRouteOwner, { paths: WEB_APP_PATHS, children: [
        /* @__PURE__ */ jsx2(AppLink, { href: "/writing", children: "Writing" }),
        /* @__PURE__ */ jsx2(Routes, { children: /* @__PURE__ */ jsx2(Route, { path: "*", element: /* @__PURE__ */ jsx2(LocationProbe, {}) }) })
      ] }) })
    );
  });
  const link = renderer.root.findByType("a");
  assert.equal(typeof link.props.onClick, "function");
  await act(async () => {
    link.props.onClick({
      button: 0,
      defaultPrevented: false,
      preventDefault() {
        this.defaultPrevented = true;
      },
      metaKey: false,
      altKey: false,
      ctrlKey: false,
      shiftKey: false
    });
  });
  assert.equal(renderer.root.findByType("span").children.join(""), "/writing");
});
