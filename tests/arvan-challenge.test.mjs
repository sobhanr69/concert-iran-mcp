import assert from "node:assert/strict";
import test from "node:test";
import { decodeArvanExpression } from "../worker/index.js";

test("decodes the restricted expressions used by Arvan's JavaScript challenge", () => {
  assert.equal(decodeArvanExpression("([]+[])['constructor']['fromCharCode'](114)+(![]+[])[+[]]+[!+[]+!+[]]+[]"), "rf2");
});
