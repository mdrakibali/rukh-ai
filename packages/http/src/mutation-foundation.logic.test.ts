import assert from "node:assert/strict";
import test from "node:test";
import { z } from "zod";
import { parseInput } from "./validate";

const sample = z.object({
  count: z.number(),
  enabled: z.boolean(),
  note: z.string(),
  address: z.object({ city: z.string().min(1) }),
});

test("parseInput accepts a valid payload and keeps exact text", () => {
  const note = "  বাংলা  \n";
  const parsed = parseInput(sample, {
    count: 0,
    enabled: false,
    note,
    address: { city: "ঢাকা" },
  });
  assert.equal(parsed.success, true);
  if (parsed.success) assert.equal(parsed.data.note, note);
});

test("parseInput reports nested field errors", () => {
  const schema = z.object({
    name: z.string().min(2),
    address: z.object({ city: z.string().min(1) }),
  });
  const parsed = parseInput(schema, { name: "", address: { city: "" } });
  assert.equal(parsed.success, false);
  if (!parsed.success) {
    assert.ok(parsed.fieldErrors?.name?.length);
    assert.ok(parsed.fieldErrors?.["address.city"]?.length);
    assert.equal(parsed.retryable, false);
  }
});
