import assert from "node:assert/strict";
import test from "node:test";
import { WorkspaceError } from "../packages/coworker-client/src/transport";
import { FetchTimeoutError } from "../packages/http/src/fetchWithTimeout";
import {
  formBoolean,
  formNumber,
  formText,
  malformedFormValue,
} from "../packages/http/src/form-values";
import { normalizeActionError } from "../packages/http/src/normalize-error";

test("form readers keep missing, empty, zero, and false distinct", () => {
  const data = new FormData();
  data.set("empty", "");
  data.set("zero", "0");
  data.set("spaced", " 1");
  data.set("flag", "false");
  data.set("note", "  keep  ");
  assert.equal(formText(data, "missing"), undefined);
  assert.equal(formText(data, "empty"), "");
  assert.equal(formText(data, "note"), "  keep  ");
  assert.equal(formNumber(data, "missing"), undefined);
  assert.equal(formNumber(data, "empty"), malformedFormValue);
  assert.equal(formNumber(data, "zero"), 0);
  assert.equal(formNumber(data, "spaced"), malformedFormValue);
  assert.equal(formBoolean(data, "missing"), undefined);
  assert.equal(formBoolean(data, "flag"), false);
  assert.equal(formBoolean(data, "empty"), malformedFormValue);
});

test("unsafe server text is not copied into a form result", () => {
  const error = new WorkspaceError(
    "select secret from users where token = 'eyJabcdefghij'",
    500,
    "server",
  );
  const result = normalizeActionError(error);
  assert.equal(result.code, "server");
  assert.equal(result.message, "The request could not be completed.");
  assert.equal(result.retryable, false);
});

test("known transport errors map to typed results", () => {
  const validation = normalizeActionError(
    new WorkspaceError("Check the required fields.", 422, "invalid_request", [
      { loc: ["body", "name"], message: "Field required", type: "missing" },
      { loc: ["body", "name"], message: "Too short", type: "string_too_short" },
    ]),
  );
  assert.equal(validation.code, "validation");
  assert.deepEqual(validation.fieldErrors?.name, [
    "Field required",
    "Too short",
  ]);
  assert.equal(
    normalizeActionError(new FetchTimeoutError(1000)).code,
    "timeout",
  );
  assert.equal(
    normalizeActionError(new TypeError("Failed to fetch")).code,
    "network",
  );
  assert.equal(
    normalizeActionError(new DOMException("aborted", "AbortError")).code,
    "cancelled",
  );
  assert.equal(
    normalizeActionError(new WorkspaceError("Sign in again.", 401)).code,
    "authentication",
  );
  assert.equal(
    normalizeActionError(new WorkspaceError("Not allowed.", 403)).code,
    "authorization",
  );
  assert.equal(
    normalizeActionError(new WorkspaceError("Stale.", 409)).code,
    "conflict",
  );
  assert.equal(normalizeActionError(new Error("boom")).code, "unexpected");
  assert.equal(
    normalizeActionError(new FetchTimeoutError(10)).outcomeUnknown,
    true,
  );
  assert.equal(normalizeActionError(new TypeError("offline")).retryable, false);
});
