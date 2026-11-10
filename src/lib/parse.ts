import { isSourceMedia, type Ingredient, type SourceMedia } from "./types";

export type RecipeDraft = {
  title: string;
  sourceUrl: string | null;
  sourceMedia: SourceMedia;
  genre: string;
  servingsBase: number;
  ingredients: Ingredient[];
  steps: string[];
  memo: string;
};

export type ParseResult =
  | { ok: true; value: RecipeDraft }
  | { ok: false; error: string };

type RawDraft = {
  title?: unknown;
  sourceUrl?: unknown;
  sourceMedia?: unknown;
  genre?: unknown;
  servingsBase?: unknown;
  ingredients?: unknown;
  steps?: unknown;
  memo?: unknown;
};

export function parseRecipeDraft(raw: RawDraft): ParseResult {
  const title = asTrimmedString(raw.title);
  if (!title) {
    return { ok: false, error: "タイトルを入力してください" };
  }

  const servingsBase = asPositiveInt(raw.servingsBase);
  if (servingsBase == null) {
    return { ok: false, error: "人数は1以上の整数にしてください" };
  }

  const sourceMediaRaw = asTrimmedString(raw.sourceMedia) || "other";
  if (!isSourceMedia(sourceMediaRaw)) {
    return { ok: false, error: "媒体の値が不正です" };
  }

  const sourceUrlText = asTrimmedString(raw.sourceUrl);
  let sourceUrl: string | null = null;
  if (sourceUrlText) {
    try {
      sourceUrl = new URL(sourceUrlText).toString();
    } catch {
      return { ok: false, error: "元リンクは http(s) の URL にしてください" };
    }
  }

  const ingredients = asIngredients(raw.ingredients);
  if (!ingredients) {
    return { ok: false, error: "食材の形式が不正です" };
  }
  if (ingredients.length === 0) {
    return { ok: false, error: "食材を1つ以上入力してください" };
  }

  const steps = asSteps(raw.steps);
  if (!steps) {
    return { ok: false, error: "手順の形式が不正です" };
  }
  if (steps.length === 0) {
    return { ok: false, error: "手順を1つ以上入力してください" };
  }

  return {
    ok: true,
    value: {
      title,
      sourceUrl,
      sourceMedia: sourceMediaRaw,
      genre: asTrimmedString(raw.genre) || "未分類",
      servingsBase,
      ingredients,
      steps,
      memo: asTrimmedString(raw.memo),
    },
  };
}

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function asPositiveInt(value: unknown): number | null {
  const n = typeof value === "number" ? value : Number(asTrimmedString(value));
  if (!Number.isInteger(n) || n < 1) {
    return null;
  }
  return n;
}

function maybeJson(value: unknown): unknown {
  if (typeof value !== "string") {
    return value;
  }
  const trimmed = value.trim();
  if (!trimmed) {
    return value;
  }
  try {
    return JSON.parse(trimmed);
  } catch {
    return value;
  }
}

function asIngredients(raw: unknown): Ingredient[] | null {
  const parsed = maybeJson(raw);
  if (!Array.isArray(parsed)) {
    return null;
  }
  const ingredients: Ingredient[] = [];
  for (const row of parsed) {
    if (typeof row !== "object" || row == null) {
      return null;
    }
    const record = row as Record<string, unknown>;
    const name = asTrimmedString(record.name);
    if (!name) {
      continue;
    }
    const unit = asTrimmedString(record.unit);
    const amountRaw = record.amount;
    let amount: number | null;
    if (amountRaw == null || amountRaw === "") {
      amount = null;
    } else {
      const n = typeof amountRaw === "number" ? amountRaw : Number(amountRaw);
      if (!Number.isFinite(n) || n < 0) {
        return null;
      }
      amount = n;
    }
    ingredients.push({ name, amount, unit });
  }
  return ingredients;
}

function asSteps(raw: unknown): string[] | null {
  if (typeof raw === "string" && !raw.trim().startsWith("[")) {
    return raw
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
  }
  const parsed = maybeJson(raw);
  if (!Array.isArray(parsed)) {
    return null;
  }
  return parsed.map((step) => asTrimmedString(step)).filter(Boolean);
}
