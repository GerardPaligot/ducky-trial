import assert from "node:assert/strict";
import { test } from "node:test";
import { parcelPrice } from "./price.js";

test("A heavier parcel costs more", () => {
  assert.equal(parcelPrice(1000), 500);
  assert.equal(parcelPrice(1001), 700);
  assert.equal(parcelPrice(3000), 900);
});
