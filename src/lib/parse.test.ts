import assert from "node:assert/strict";
import { test } from "node:test";
import { parseRecipeDraft } from "./parse";

const valid = {
  title: "鶏の照り焼き",
  sourceUrl: "https://cookpad.com/example",
  sourceMedia: "cookpad",
  genre: "和食",
  servingsBase: "2",
  ingredients: JSON.stringify([
    { name: "鶏もも肉", amount: 300, unit: "g" },
    { name: "塩", amount: "", unit: "適量" },
  ]),
  steps: "両面を焼く\nタレを絡める",
  memo: "余熱で火を通す",
};

test("正しい入力は Draft になる", () => {
  const result = parseRecipeDraft(valid);
  assert.equal(result.ok, true);
  if (!result.ok) {
    return;
  }
  assert.equal(result.value.title, "鶏の照り焼き");
  assert.equal(result.value.servingsBase, 2);
  assert.equal(result.value.ingredients[1]?.amount, null);
  assert.deepEqual(result.value.steps, ["両面を焼く", "タレを絡める"]);
  assert.equal(result.value.sourceUrl, "https://cookpad.com/example");
});

test("タイトルが空ならエラー", () => {
  const result = parseRecipeDraft({ ...valid, title: "  " });
  assert.equal(result.ok, false);
});

test("人数が0ならエラー", () => {
  const result = parseRecipeDraft({ ...valid, servingsBase: "0" });
  assert.equal(result.ok, false);
});

test("媒体が不正ならエラー", () => {
  const result = parseRecipeDraft({ ...valid, sourceMedia: "tiktok" });
  assert.equal(result.ok, false);
});

test("URL が http でなければエラー", () => {
  const result = parseRecipeDraft({ ...valid, sourceUrl: "cookpad.com/x" });
  assert.equal(result.ok, false);
});

test("食材が0件ならエラー", () => {
  const result = parseRecipeDraft({
    ...valid,
    ingredients: JSON.stringify([{ name: "  ", amount: 1, unit: "g" }]),
  });
  assert.equal(result.ok, false);
});

test("ジャンルが空なら未分類", () => {
  const result = parseRecipeDraft({ ...valid, genre: "" });
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.value.genre, "未分類");
  }
});

test("元リンクが空なら null", () => {
  const result = parseRecipeDraft({ ...valid, sourceUrl: "" });
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.value.sourceUrl, null);
  }
});
