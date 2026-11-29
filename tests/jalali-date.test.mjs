import assert from "node:assert/strict";
import test from "node:test";
import { jalaliDateRange } from "../worker/index.js";

test("normalizes Persian Jalali inputs and multi-day event dates", () => {
  assert.deepEqual(jalaliDateRange("۱۴۰۵/۰۹/۱۲"), [14050912, 14050912]);
  assert.deepEqual(jalaliDateRange("13 و 14 آذر 1405"), [14050913, 14050914]);
  assert.deepEqual(jalaliDateRange("13 آذر", 1405), [14050913, 14050913]);
});
