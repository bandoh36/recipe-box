import assert from "node:assert/strict";
import { test } from "node:test";
import { scaleAmount, scaleIngredients } from "./scale";
import type { Ingredient } from "./types";

const chicken: Ingredient = { name: "鶏もも肉", amount: 300, unit: "g" };
const salt: Ingredient = { name: "塩", amount: null, unit: "適量" };

test("人数を倍にすると分量も倍になる", () => {
  assert.equal(scaleAmount(300, 2, 4), 600);
});

test("2人分の300gを3人分にすると450g", () => {
  assert.equal(scaleAmount(300, 2, 3), 450);
});

test("適量は人数を変えても null のまま", () => {
  assert.equal(scaleAmount(null, 2, 4), null);
});

test("割り切れない量は小数第3位で丸める", () => {
  assert.equal(scaleAmount(1, 3, 1), 0.333);
});

test("基準人数が1未満なら投げる", () => {
  assert.throws(() => scaleAmount(100, 0, 2), RangeError);
});

test("目標人数が1未満なら投げる", () => {
  assert.throws(() => scaleAmount(100, 2, 0), RangeError);
});

test("食材配列ごと張り替える。適量は触らない", () => {
  const scaled = scaleIngredients([chicken, salt], 2, 4);
  assert.deepEqual(scaled, [
    { name: "鶏もも肉", amount: 600, unit: "g" },
    { name: "塩", amount: null, unit: "適量" },
  ]);
});
