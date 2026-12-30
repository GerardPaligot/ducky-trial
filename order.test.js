import assert from "node:assert/strict";
import { test } from "node:test";
import { orderPrice } from "./order.js";

test("An empty order costs nothing", () => {
  assert.equal(orderPrice([]), 0);
});
