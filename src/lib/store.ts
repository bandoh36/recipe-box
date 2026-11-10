import { access, copyFile, mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import type { RecipeDraft } from "./parse";
import type { Recipe } from "./types";

const dataDir = path.join(process.cwd(), "data");
const dataFile = path.join(dataDir, "recipes.json");
const seedFile = path.join(dataDir, "recipes.seed.json");
const tempFile = path.join(dataDir, "recipes.json.tmp");

export async function listRecipes(): Promise<Recipe[]> {
  const recipes = await readAll();
  return [...recipes].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function getRecipe(id: string): Promise<Recipe | null> {
  const recipes = await readAll();
  return recipes.find((recipe) => recipe.id === id) ?? null;
}

export async function createRecipe(draft: RecipeDraft): Promise<Recipe> {
  const now = new Date().toISOString();
  const recipe: Recipe = {
    ...draft,
    id: randomUUID(),
    createdAt: now,
    updatedAt: now,
  };
  const recipes = await readAll();
  recipes.push(recipe);
  await writeAll(recipes);
  return recipe;
}

export async function updateRecipe(id: string, draft: RecipeDraft): Promise<Recipe | null> {
  const recipes = await readAll();
  const index = recipes.findIndex((recipe) => recipe.id === id);
  if (index < 0) {
    return null;
  }
  const current = recipes[index];
  if (!current) {
    return null;
  }
  const updated: Recipe = {
    ...current,
    ...draft,
    id: current.id,
    createdAt: current.createdAt,
    updatedAt: new Date().toISOString(),
  };
  recipes[index] = updated;
  await writeAll(recipes);
  return updated;
}

async function readAll(): Promise<Recipe[]> {
  await ensureDataFile();
  const text = await readFile(dataFile, "utf8");
  const parsed: unknown = JSON.parse(text);
  if (!Array.isArray(parsed)) {
    throw new Error("recipes.json の形式が配列ではありません");
  }
  return parsed as Recipe[];
}

async function writeAll(recipes: Recipe[]): Promise<void> {
  await mkdir(dataDir, { recursive: true });
  try {
    await writeFile(tempFile, `${JSON.stringify(recipes, null, 2)}\n`, "utf8");
    // rename は既存ファイルを上書きする。先に消すと失敗時に正が無くなる
    await rename(tempFile, dataFile);
  } catch (error) {
    await rm(tempFile, { force: true });
    throw error;
  }
}

async function ensureDataFile(): Promise<void> {
  await mkdir(dataDir, { recursive: true });
  try {
    await access(dataFile);
  } catch {
    await copyFile(seedFile, dataFile);
  }
}
