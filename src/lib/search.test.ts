import assert from "node:assert/strict";
import { test } from "node:test";
import { filterRecipes, uniqueGenres } from "./search";
import type { Recipe } from "./types";

function recipe(partial: Partial<Recipe> & Pick<Recipe, "id" | "title">): Recipe {
  return {
    sourceUrl: null,
    sourceMedia: "other",
    genre: "和食",
    servingsBase: 2,
    ingredients: [{ name: "鶏もも肉", amount: 300, unit: "g" }],
    steps: ["焼く"],
    memo: "",
    createdAt: "2026-09-11T00:00:00.000Z",
    updatedAt: "2026-09-11T00:00:00.000Z",
    ...partial,
  };
}

const recipes: Recipe[] = [
  recipe({ id: "a", title: "鶏の照り焼き", genre: "和食" }),
  recipe({
    id: "b",
    title: "ペペロンチーノ",
    genre: "イタリアン",
    ingredients: [{ name: "スパゲッティ", amount: 200, unit: "g" }],
  }),
  recipe({
    id: "c",
    title: "豆腐チャンプルー",
    genre: "沖縄",
    ingredients: [{ name: "木綿豆腐", amount: 1, unit: "丁" }],
    memo: "余った豆腐で",
  }),
];

test("空の条件は全部返す", () => {
  assert.equal(filterRecipes(recipes, {}).length, 3);
});

test("タイトルに部分一致する", () => {
  const found = filterRecipes(recipes, { query: "照り" });
  assert.deepEqual(
    found.map((item) => item.id),
    ["a"],
  );
});

test("食材名で絞る", () => {
  const found = filterRecipes(recipes, { query: "豆腐" });
  assert.deepEqual(
    found.map((item) => item.id),
    ["c"],
  );
});

test("ジャンルは完全一致（大小無視）", () => {
  const found = filterRecipes(recipes, { genre: "イタリアン" });
  assert.deepEqual(
    found.map((item) => item.id),
    ["b"],
  );
});

test("ジャンルとクエリを同時に使える", () => {
  const found = filterRecipes(recipes, { query: "鶏", genre: "和食" });
  assert.equal(found.length, 1);
  assert.equal(found[0]?.id, "a");
});

test("ジャンル一覧は重複なしで日本語順", () => {
  assert.deepEqual(uniqueGenres(recipes), ["イタリアン", "沖縄", "和食"]);
});
