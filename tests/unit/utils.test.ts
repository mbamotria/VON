import test from "node:test";
import assert from "node:assert/strict";
import { cn, formatBDT } from "../../src/lib/utils";

test("formats prices in Bangladeshi taka without decimal noise", () => {
  assert.match(formatBDT(1250), /1,250/);
  assert.match(formatBDT("0"), /0/);
});

test("marks absent prices as unavailable", () => {
  assert.equal(formatBDT(null), "Price unavailable");
  assert.equal(formatBDT(Number.NaN), "Price unavailable");
});

test("merges conflicting utility classes", () => {
  assert.equal(cn("px-2 text-sm", "px-4"), "text-sm px-4");
});
