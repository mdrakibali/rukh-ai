// ../../packages/coworker-ui/src/conversationExport.test.ts
import assert from "node:assert/strict";
import test from "node:test";

// ../../packages/coworker-ui/src/conversationExport.ts
function buildConversationMarkdown(conversation2, messages2, sourceLabel = () => "Attached source", exportedAt = (/* @__PURE__ */ new Date()).toISOString()) {
  const lines = ["# " + conversation2.title, "", "Exported: " + exportedAt, ""];
  for (const message of messages2) {
    lines.push("## You", "", message.created_at, "", message.text, "");
    const labels = message.selected_sources.map(sourceLabel).filter(Boolean);
    if (labels.length) lines.push("Attachments: " + labels.join(", "), "");
    const reply = message.assistant_reply;
    if (reply?.state === "completed" && reply.text.trim()) {
      lines.push("## Rukh AI", "", reply.text.trim(), "");
      if (reply.context_truncated) {
        lines.push(
          "> Context was truncated to the most recent messages that fit.",
          ""
        );
      }
    } else if (reply) {
      lines.push("> Rukh AI reply status: " + reply.state, "");
      if (reply.error) lines.push("> " + reply.error, "");
    }
    const agentRunCount = message.resource_links.filter(
      (link) => link.resource_type === "agent_run"
    ).length;
    if (agentRunCount) lines.push("Agent runs linked: " + agentRunCount, "");
    lines.push("---", "");
  }
  return lines.join("\n").trimEnd() + "\n";
}
function buildConversationJson(conversation2, messages2, exportedAt = (/* @__PURE__ */ new Date()).toISOString()) {
  return JSON.stringify(
    {
      schema_version: 1,
      exported_at: exportedAt,
      conversation: conversation2,
      messages: messages2
    },
    null,
    2
  ) + "\n";
}
function conversationExportFilename(title, extension) {
  const safe = title.normalize("NFKC").replace(/[/\\\u0000-\u001f\u007f]+/g, "-").replace(/[^\p{L}\p{M}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "").slice(0, 80);
  return (safe || "rukh-conversation") + "." + extension;
}

// ../../packages/coworker-ui/src/conversationExport.test.ts
var conversation = {
  id: "conversation-1",
  title: "Project plan",
  message_sequence: 1,
  created_at: "2026-11-04T00:00:00Z",
  updated_at: "2026-11-04T00:01:00Z"
};
var messages = [
  {
    id: "message-1",
    conversation_id: conversation.id,
    sequence: 1,
    text: "Prepare the project plan.",
    selected_sources: [
      { resource_type: "document_version", resource_id: "version-1" }
    ],
    resource_links: [],
    created_at: "2026-11-04T00:00:30Z",
    assistant_reply: {
      state: "completed",
      text: "## Summary\n\nThe plan is ready.",
      context_truncated: true
    }
  }
];
test("Markdown export includes the full turn, assistant answer, and attachment label", () => {
  const value = buildConversationMarkdown(
    conversation,
    messages,
    (source) => source.resource_id === "version-1" ? "brief.pdf" : "Attached source",
    "2026-11-04T01:00:00Z"
  );
  assert.match(value, /^# Project plan/m);
  assert.match(value, /Prepare the project plan\./);
  assert.match(value, /## Rukh AI/);
  assert.match(value, /The plan is ready\./);
  assert.match(value, /brief\.pdf/);
  assert.match(value, /context was truncated/i);
});
test("JSON export is valid and preserves conversation message provenance", () => {
  const value = JSON.parse(
    buildConversationJson(conversation, messages, "2026-11-04T01:00:00Z")
  );
  assert.equal(value.schema_version, 1);
  assert.equal(value.conversation.title, "Project plan");
  assert.equal(
    value.messages[0].assistant_reply.text,
    "## Summary\n\nThe plan is ready."
  );
  assert.equal(value.messages[0].selected_sources[0].resource_id, "version-1");
});
test("export filenames remove path separators and control characters while retaining Unicode", () => {
  assert.equal(
    conversationExportFilename("../\u09AA\u09CD\u09B0\u0995\u09B2\u09CD\u09AA\\report\n", "md"),
    "\u09AA\u09CD\u09B0\u0995\u09B2\u09CD\u09AA-report.md"
  );
});
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vcGFja2FnZXMvY293b3JrZXItdWkvc3JjL2NvbnZlcnNhdGlvbkV4cG9ydC50ZXN0LnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLXVpL3NyYy9jb252ZXJzYXRpb25FeHBvcnQudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImltcG9ydCBhc3NlcnQgZnJvbSBcIm5vZGU6YXNzZXJ0L3N0cmljdFwiO1xuaW1wb3J0IHRlc3QgZnJvbSBcIm5vZGU6dGVzdFwiO1xuaW1wb3J0IHtcbiAgYnVpbGRDb252ZXJzYXRpb25Kc29uLFxuICBidWlsZENvbnZlcnNhdGlvbk1hcmtkb3duLFxuICBjb252ZXJzYXRpb25FeHBvcnRGaWxlbmFtZSxcbn0gZnJvbSBcIi4vY29udmVyc2F0aW9uRXhwb3J0XCI7XG5pbXBvcnQgdHlwZSB7XG4gIENvbnZlcnNhdGlvbk1lc3NhZ2VSZWNvcmQsXG4gIENvbnZlcnNhdGlvblJlY29yZCxcbn0gZnJvbSBcIkBydWtoL2Nvd29ya2VyLWNsaWVudFwiO1xuXG5jb25zdCBjb252ZXJzYXRpb246IENvbnZlcnNhdGlvblJlY29yZCA9IHtcbiAgaWQ6IFwiY29udmVyc2F0aW9uLTFcIixcbiAgdGl0bGU6IFwiUHJvamVjdCBwbGFuXCIsXG4gIG1lc3NhZ2Vfc2VxdWVuY2U6IDEsXG4gIGNyZWF0ZWRfYXQ6IFwiMjAyNi0xMS0wNFQwMDowMDowMFpcIixcbiAgdXBkYXRlZF9hdDogXCIyMDI2LTExLTA0VDAwOjAxOjAwWlwiLFxufTtcbmNvbnN0IG1lc3NhZ2VzOiBDb252ZXJzYXRpb25NZXNzYWdlUmVjb3JkW10gPSBbXG4gIHtcbiAgICBpZDogXCJtZXNzYWdlLTFcIixcbiAgICBjb252ZXJzYXRpb25faWQ6IGNvbnZlcnNhdGlvbi5pZCxcbiAgICBzZXF1ZW5jZTogMSxcbiAgICB0ZXh0OiBcIlByZXBhcmUgdGhlIHByb2plY3QgcGxhbi5cIixcbiAgICBzZWxlY3RlZF9zb3VyY2VzOiBbXG4gICAgICB7IHJlc291cmNlX3R5cGU6IFwiZG9jdW1lbnRfdmVyc2lvblwiLCByZXNvdXJjZV9pZDogXCJ2ZXJzaW9uLTFcIiB9LFxuICAgIF0sXG4gICAgcmVzb3VyY2VfbGlua3M6IFtdLFxuICAgIGNyZWF0ZWRfYXQ6IFwiMjAyNi0xMS0wNFQwMDowMDozMFpcIixcbiAgICBhc3Npc3RhbnRfcmVwbHk6IHtcbiAgICAgIHN0YXRlOiBcImNvbXBsZXRlZFwiLFxuICAgICAgdGV4dDogXCIjIyBTdW1tYXJ5XFxuXFxuVGhlIHBsYW4gaXMgcmVhZHkuXCIsXG4gICAgICBjb250ZXh0X3RydW5jYXRlZDogdHJ1ZSxcbiAgICB9LFxuICB9LFxuXTtcblxudGVzdChcIk1hcmtkb3duIGV4cG9ydCBpbmNsdWRlcyB0aGUgZnVsbCB0dXJuLCBhc3Npc3RhbnQgYW5zd2VyLCBhbmQgYXR0YWNobWVudCBsYWJlbFwiLCAoKSA9PiB7XG4gIGNvbnN0IHZhbHVlID0gYnVpbGRDb252ZXJzYXRpb25NYXJrZG93bihcbiAgICBjb252ZXJzYXRpb24sXG4gICAgbWVzc2FnZXMsXG4gICAgKHNvdXJjZSkgPT5cbiAgICAgIHNvdXJjZS5yZXNvdXJjZV9pZCA9PT0gXCJ2ZXJzaW9uLTFcIiA/IFwiYnJpZWYucGRmXCIgOiBcIkF0dGFjaGVkIHNvdXJjZVwiLFxuICAgIFwiMjAyNi0xMS0wNFQwMTowMDowMFpcIixcbiAgKTtcbiAgYXNzZXJ0Lm1hdGNoKHZhbHVlLCAvXiMgUHJvamVjdCBwbGFuL20pO1xuICBhc3NlcnQubWF0Y2godmFsdWUsIC9QcmVwYXJlIHRoZSBwcm9qZWN0IHBsYW5cXC4vKTtcbiAgYXNzZXJ0Lm1hdGNoKHZhbHVlLCAvIyMgUnVraCBBSS8pO1xuICBhc3NlcnQubWF0Y2godmFsdWUsIC9UaGUgcGxhbiBpcyByZWFkeVxcLi8pO1xuICBhc3NlcnQubWF0Y2godmFsdWUsIC9icmllZlxcLnBkZi8pO1xuICBhc3NlcnQubWF0Y2godmFsdWUsIC9jb250ZXh0IHdhcyB0cnVuY2F0ZWQvaSk7XG59KTtcblxudGVzdChcIkpTT04gZXhwb3J0IGlzIHZhbGlkIGFuZCBwcmVzZXJ2ZXMgY29udmVyc2F0aW9uIG1lc3NhZ2UgcHJvdmVuYW5jZVwiLCAoKSA9PiB7XG4gIGNvbnN0IHZhbHVlID0gSlNPTi5wYXJzZShcbiAgICBidWlsZENvbnZlcnNhdGlvbkpzb24oY29udmVyc2F0aW9uLCBtZXNzYWdlcywgXCIyMDI2LTExLTA0VDAxOjAwOjAwWlwiKSxcbiAgKTtcbiAgYXNzZXJ0LmVxdWFsKHZhbHVlLnNjaGVtYV92ZXJzaW9uLCAxKTtcbiAgYXNzZXJ0LmVxdWFsKHZhbHVlLmNvbnZlcnNhdGlvbi50aXRsZSwgXCJQcm9qZWN0IHBsYW5cIik7XG4gIGFzc2VydC5lcXVhbChcbiAgICB2YWx1ZS5tZXNzYWdlc1swXS5hc3Npc3RhbnRfcmVwbHkudGV4dCxcbiAgICBcIiMjIFN1bW1hcnlcXG5cXG5UaGUgcGxhbiBpcyByZWFkeS5cIixcbiAgKTtcbiAgYXNzZXJ0LmVxdWFsKHZhbHVlLm1lc3NhZ2VzWzBdLnNlbGVjdGVkX3NvdXJjZXNbMF0ucmVzb3VyY2VfaWQsIFwidmVyc2lvbi0xXCIpO1xufSk7XG5cbnRlc3QoXCJleHBvcnQgZmlsZW5hbWVzIHJlbW92ZSBwYXRoIHNlcGFyYXRvcnMgYW5kIGNvbnRyb2wgY2hhcmFjdGVycyB3aGlsZSByZXRhaW5pbmcgVW5pY29kZVwiLCAoKSA9PiB7XG4gIGFzc2VydC5lcXVhbChcbiAgICBjb252ZXJzYXRpb25FeHBvcnRGaWxlbmFtZShcIi4uL1x1MDlBQVx1MDlDRFx1MDlCMFx1MDk5NVx1MDlCMlx1MDlDRFx1MDlBQVxcXFxyZXBvcnRcXG5cIiwgXCJtZFwiKSxcbiAgICBcIlx1MDlBQVx1MDlDRFx1MDlCMFx1MDk5NVx1MDlCMlx1MDlDRFx1MDlBQS1yZXBvcnQubWRcIixcbiAgKTtcbn0pO1xuIiwgImltcG9ydCB0eXBlIHtcbiAgQ29udmVyc2F0aW9uTWVzc2FnZVJlY29yZCxcbiAgQ29udmVyc2F0aW9uUmVjb3JkLFxufSBmcm9tIFwiQHJ1a2gvY293b3JrZXItY2xpZW50XCI7XG5cbmV4cG9ydCB0eXBlIENvbnZlcnNhdGlvblNvdXJjZUxhYmVsID0gKFxuICBzb3VyY2U6IFJlY29yZDxzdHJpbmcsIHVua25vd24+LFxuKSA9PiBzdHJpbmc7XG5cbmV4cG9ydCBmdW5jdGlvbiBidWlsZENvbnZlcnNhdGlvbk1hcmtkb3duKFxuICBjb252ZXJzYXRpb246IENvbnZlcnNhdGlvblJlY29yZCxcbiAgbWVzc2FnZXM6IENvbnZlcnNhdGlvbk1lc3NhZ2VSZWNvcmRbXSxcbiAgc291cmNlTGFiZWw6IENvbnZlcnNhdGlvblNvdXJjZUxhYmVsID0gKCkgPT4gXCJBdHRhY2hlZCBzb3VyY2VcIixcbiAgZXhwb3J0ZWRBdCA9IG5ldyBEYXRlKCkudG9JU09TdHJpbmcoKSxcbik6IHN0cmluZyB7XG4gIGNvbnN0IGxpbmVzID0gW1wiIyBcIiArIGNvbnZlcnNhdGlvbi50aXRsZSwgXCJcIiwgXCJFeHBvcnRlZDogXCIgKyBleHBvcnRlZEF0LCBcIlwiXTtcblxuICBmb3IgKGNvbnN0IG1lc3NhZ2Ugb2YgbWVzc2FnZXMpIHtcbiAgICBsaW5lcy5wdXNoKFwiIyMgWW91XCIsIFwiXCIsIG1lc3NhZ2UuY3JlYXRlZF9hdCwgXCJcIiwgbWVzc2FnZS50ZXh0LCBcIlwiKTtcblxuICAgIGNvbnN0IGxhYmVscyA9IG1lc3NhZ2Uuc2VsZWN0ZWRfc291cmNlcy5tYXAoc291cmNlTGFiZWwpLmZpbHRlcihCb29sZWFuKTtcbiAgICBpZiAobGFiZWxzLmxlbmd0aCkgbGluZXMucHVzaChcIkF0dGFjaG1lbnRzOiBcIiArIGxhYmVscy5qb2luKFwiLCBcIiksIFwiXCIpO1xuXG4gICAgY29uc3QgcmVwbHkgPSBtZXNzYWdlLmFzc2lzdGFudF9yZXBseTtcbiAgICBpZiAocmVwbHk/LnN0YXRlID09PSBcImNvbXBsZXRlZFwiICYmIHJlcGx5LnRleHQudHJpbSgpKSB7XG4gICAgICBsaW5lcy5wdXNoKFwiIyMgUnVraCBBSVwiLCBcIlwiLCByZXBseS50ZXh0LnRyaW0oKSwgXCJcIik7XG4gICAgICBpZiAocmVwbHkuY29udGV4dF90cnVuY2F0ZWQpIHtcbiAgICAgICAgbGluZXMucHVzaChcbiAgICAgICAgICBcIj4gQ29udGV4dCB3YXMgdHJ1bmNhdGVkIHRvIHRoZSBtb3N0IHJlY2VudCBtZXNzYWdlcyB0aGF0IGZpdC5cIixcbiAgICAgICAgICBcIlwiLFxuICAgICAgICApO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAocmVwbHkpIHtcbiAgICAgIGxpbmVzLnB1c2goXCI+IFJ1a2ggQUkgcmVwbHkgc3RhdHVzOiBcIiArIHJlcGx5LnN0YXRlLCBcIlwiKTtcbiAgICAgIGlmIChyZXBseS5lcnJvcikgbGluZXMucHVzaChcIj4gXCIgKyByZXBseS5lcnJvciwgXCJcIik7XG4gICAgfVxuXG4gICAgY29uc3QgYWdlbnRSdW5Db3VudCA9IG1lc3NhZ2UucmVzb3VyY2VfbGlua3MuZmlsdGVyKFxuICAgICAgKGxpbmspID0+IGxpbmsucmVzb3VyY2VfdHlwZSA9PT0gXCJhZ2VudF9ydW5cIixcbiAgICApLmxlbmd0aDtcbiAgICBpZiAoYWdlbnRSdW5Db3VudCkgbGluZXMucHVzaChcIkFnZW50IHJ1bnMgbGlua2VkOiBcIiArIGFnZW50UnVuQ291bnQsIFwiXCIpO1xuICAgIGxpbmVzLnB1c2goXCItLS1cIiwgXCJcIik7XG4gIH1cblxuICByZXR1cm4gbGluZXMuam9pbihcIlxcblwiKS50cmltRW5kKCkgKyBcIlxcblwiO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYnVpbGRDb252ZXJzYXRpb25Kc29uKFxuICBjb252ZXJzYXRpb246IENvbnZlcnNhdGlvblJlY29yZCxcbiAgbWVzc2FnZXM6IENvbnZlcnNhdGlvbk1lc3NhZ2VSZWNvcmRbXSxcbiAgZXhwb3J0ZWRBdCA9IG5ldyBEYXRlKCkudG9JU09TdHJpbmcoKSxcbik6IHN0cmluZyB7XG4gIHJldHVybiAoXG4gICAgSlNPTi5zdHJpbmdpZnkoXG4gICAgICB7XG4gICAgICAgIHNjaGVtYV92ZXJzaW9uOiAxLFxuICAgICAgICBleHBvcnRlZF9hdDogZXhwb3J0ZWRBdCxcbiAgICAgICAgY29udmVyc2F0aW9uLFxuICAgICAgICBtZXNzYWdlcyxcbiAgICAgIH0sXG4gICAgICBudWxsLFxuICAgICAgMixcbiAgICApICsgXCJcXG5cIlxuICApO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY29udmVyc2F0aW9uRXhwb3J0RmlsZW5hbWUoXG4gIHRpdGxlOiBzdHJpbmcsXG4gIGV4dGVuc2lvbjogXCJtZFwiIHwgXCJqc29uXCIsXG4pOiBzdHJpbmcge1xuICBjb25zdCBzYWZlID0gdGl0bGVcbiAgICAubm9ybWFsaXplKFwiTkZLQ1wiKVxuICAgIC5yZXBsYWNlKC9bL1xcXFxcXHUwMDAwLVxcdTAwMWZcXHUwMDdmXSsvZywgXCItXCIpXG4gICAgLnJlcGxhY2UoL1teXFxwe0x9XFxwe019XFxwe059XSsvZ3UsIFwiLVwiKVxuICAgIC5yZXBsYWNlKC9eLSt8LSskL2csIFwiXCIpXG4gICAgLnNsaWNlKDAsIDgwKTtcbiAgcmV0dXJuIChzYWZlIHx8IFwicnVraC1jb252ZXJzYXRpb25cIikgKyBcIi5cIiArIGV4dGVuc2lvbjtcbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBQSxPQUFPLFlBQVk7QUFDbkIsT0FBTyxVQUFVOzs7QUNRVixTQUFTLDBCQUNkQSxlQUNBQyxXQUNBLGNBQXVDLE1BQU0sbUJBQzdDLGNBQWEsb0JBQUksS0FBSyxHQUFFLFlBQVksR0FDNUI7QUFDUixRQUFNLFFBQVEsQ0FBQyxPQUFPRCxjQUFhLE9BQU8sSUFBSSxlQUFlLFlBQVksRUFBRTtBQUUzRSxhQUFXLFdBQVdDLFdBQVU7QUFDOUIsVUFBTSxLQUFLLFVBQVUsSUFBSSxRQUFRLFlBQVksSUFBSSxRQUFRLE1BQU0sRUFBRTtBQUVqRSxVQUFNLFNBQVMsUUFBUSxpQkFBaUIsSUFBSSxXQUFXLEVBQUUsT0FBTyxPQUFPO0FBQ3ZFLFFBQUksT0FBTyxPQUFRLE9BQU0sS0FBSyxrQkFBa0IsT0FBTyxLQUFLLElBQUksR0FBRyxFQUFFO0FBRXJFLFVBQU0sUUFBUSxRQUFRO0FBQ3RCLFFBQUksT0FBTyxVQUFVLGVBQWUsTUFBTSxLQUFLLEtBQUssR0FBRztBQUNyRCxZQUFNLEtBQUssY0FBYyxJQUFJLE1BQU0sS0FBSyxLQUFLLEdBQUcsRUFBRTtBQUNsRCxVQUFJLE1BQU0sbUJBQW1CO0FBQzNCLGNBQU07QUFBQSxVQUNKO0FBQUEsVUFDQTtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsSUFDRixXQUFXLE9BQU87QUFDaEIsWUFBTSxLQUFLLDZCQUE2QixNQUFNLE9BQU8sRUFBRTtBQUN2RCxVQUFJLE1BQU0sTUFBTyxPQUFNLEtBQUssT0FBTyxNQUFNLE9BQU8sRUFBRTtBQUFBLElBQ3BEO0FBRUEsVUFBTSxnQkFBZ0IsUUFBUSxlQUFlO0FBQUEsTUFDM0MsQ0FBQyxTQUFTLEtBQUssa0JBQWtCO0FBQUEsSUFDbkMsRUFBRTtBQUNGLFFBQUksY0FBZSxPQUFNLEtBQUssd0JBQXdCLGVBQWUsRUFBRTtBQUN2RSxVQUFNLEtBQUssT0FBTyxFQUFFO0FBQUEsRUFDdEI7QUFFQSxTQUFPLE1BQU0sS0FBSyxJQUFJLEVBQUUsUUFBUSxJQUFJO0FBQ3RDO0FBRU8sU0FBUyxzQkFDZEQsZUFDQUMsV0FDQSxjQUFhLG9CQUFJLEtBQUssR0FBRSxZQUFZLEdBQzVCO0FBQ1IsU0FDRSxLQUFLO0FBQUEsSUFDSDtBQUFBLE1BQ0UsZ0JBQWdCO0FBQUEsTUFDaEIsYUFBYTtBQUFBLE1BQ2IsY0FBQUQ7QUFBQSxNQUNBLFVBQUFDO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsRUFDRixJQUFJO0FBRVI7QUFFTyxTQUFTLDJCQUNkLE9BQ0EsV0FDUTtBQUNSLFFBQU0sT0FBTyxNQUNWLFVBQVUsTUFBTSxFQUNoQixRQUFRLDhCQUE4QixHQUFHLEVBQ3pDLFFBQVEseUJBQXlCLEdBQUcsRUFDcEMsUUFBUSxZQUFZLEVBQUUsRUFDdEIsTUFBTSxHQUFHLEVBQUU7QUFDZCxVQUFRLFFBQVEsdUJBQXVCLE1BQU07QUFDL0M7OztBRGpFQSxJQUFNLGVBQW1DO0FBQUEsRUFDdkMsSUFBSTtBQUFBLEVBQ0osT0FBTztBQUFBLEVBQ1Asa0JBQWtCO0FBQUEsRUFDbEIsWUFBWTtBQUFBLEVBQ1osWUFBWTtBQUNkO0FBQ0EsSUFBTSxXQUF3QztBQUFBLEVBQzVDO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixpQkFBaUIsYUFBYTtBQUFBLElBQzlCLFVBQVU7QUFBQSxJQUNWLE1BQU07QUFBQSxJQUNOLGtCQUFrQjtBQUFBLE1BQ2hCLEVBQUUsZUFBZSxvQkFBb0IsYUFBYSxZQUFZO0FBQUEsSUFDaEU7QUFBQSxJQUNBLGdCQUFnQixDQUFDO0FBQUEsSUFDakIsWUFBWTtBQUFBLElBQ1osaUJBQWlCO0FBQUEsTUFDZixPQUFPO0FBQUEsTUFDUCxNQUFNO0FBQUEsTUFDTixtQkFBbUI7QUFBQSxJQUNyQjtBQUFBLEVBQ0Y7QUFDRjtBQUVBLEtBQUssa0ZBQWtGLE1BQU07QUFDM0YsUUFBTSxRQUFRO0FBQUEsSUFDWjtBQUFBLElBQ0E7QUFBQSxJQUNBLENBQUMsV0FDQyxPQUFPLGdCQUFnQixjQUFjLGNBQWM7QUFBQSxJQUNyRDtBQUFBLEVBQ0Y7QUFDQSxTQUFPLE1BQU0sT0FBTyxrQkFBa0I7QUFDdEMsU0FBTyxNQUFNLE9BQU8sNEJBQTRCO0FBQ2hELFNBQU8sTUFBTSxPQUFPLFlBQVk7QUFDaEMsU0FBTyxNQUFNLE9BQU8scUJBQXFCO0FBQ3pDLFNBQU8sTUFBTSxPQUFPLFlBQVk7QUFDaEMsU0FBTyxNQUFNLE9BQU8sd0JBQXdCO0FBQzlDLENBQUM7QUFFRCxLQUFLLHNFQUFzRSxNQUFNO0FBQy9FLFFBQU0sUUFBUSxLQUFLO0FBQUEsSUFDakIsc0JBQXNCLGNBQWMsVUFBVSxzQkFBc0I7QUFBQSxFQUN0RTtBQUNBLFNBQU8sTUFBTSxNQUFNLGdCQUFnQixDQUFDO0FBQ3BDLFNBQU8sTUFBTSxNQUFNLGFBQWEsT0FBTyxjQUFjO0FBQ3JELFNBQU87QUFBQSxJQUNMLE1BQU0sU0FBUyxDQUFDLEVBQUUsZ0JBQWdCO0FBQUEsSUFDbEM7QUFBQSxFQUNGO0FBQ0EsU0FBTyxNQUFNLE1BQU0sU0FBUyxDQUFDLEVBQUUsaUJBQWlCLENBQUMsRUFBRSxhQUFhLFdBQVc7QUFDN0UsQ0FBQztBQUVELEtBQUssMEZBQTBGLE1BQU07QUFDbkcsU0FBTztBQUFBLElBQ0wsMkJBQTJCLDJEQUF3QixJQUFJO0FBQUEsSUFDdkQ7QUFBQSxFQUNGO0FBQ0YsQ0FBQzsiLAogICJuYW1lcyI6IFsiY29udmVyc2F0aW9uIiwgIm1lc3NhZ2VzIl0KfQo=
