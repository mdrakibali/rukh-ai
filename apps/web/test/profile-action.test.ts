import assert from "node:assert/strict";
import test from "node:test";
import { createProfileAction } from "../src/features/profile/profile.action";

test("profile action skips submit when input is invalid and keeps exact text", async () => {
  let calls = 0;
  const action = createProfileAction(async (input) => {
    calls += 1;
    assert.equal(input.note, "  বাংলা \n");
    return { saved: true };
  });
  const note = "  বাংলা \n";
  const invalid = await action(
    {
      name: "R",
      nickname: "ok",
      note,
      language: "bn",
      updates: false,
      password: "",
    },
    { signal: new AbortController().signal },
  );
  assert.equal(invalid.success, false);
  assert.equal(calls, 0);
  const valid = await action(
    {
      name: "Rakib",
      nickname: "ok",
      note,
      language: "bn",
      updates: false,
      password: "",
    },
    { signal: new AbortController().signal },
  );
  assert.equal(valid.success, true);
  assert.equal(calls, 1);
});
