"use server";

import { redirect } from "next/navigation";
import { parseRecipeDraft } from "@/lib/parse";
import { createRecipe, updateRecipe } from "@/lib/store";

export type ActionState = { error?: string };

export async function createRecipeAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = parseRecipeDraft(formDataToRaw(formData));
  if (!parsed.ok) {
    return { error: parsed.error };
  }
  const recipe = await createRecipe(parsed.value);
  redirect(`/recipes/${recipe.id}`);
}

export async function updateRecipeAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const id = String(formData.get("id") ?? "");
  if (!id) {
    return { error: "レシピ ID がありません" };
  }
  const parsed = parseRecipeDraft(formDataToRaw(formData));
  if (!parsed.ok) {
    return { error: parsed.error };
  }
  const recipe = await updateRecipe(id, parsed.value);
  if (!recipe) {
    return { error: "レシピが見つかりません" };
  }
  redirect(`/recipes/${recipe.id}`);
}

function formDataToRaw(formData: FormData) {
  return {
    title: formData.get("title"),
    sourceUrl: formData.get("sourceUrl"),
    sourceMedia: formData.get("sourceMedia"),
    genre: formData.get("genre"),
    servingsBase: formData.get("servingsBase"),
    ingredients: formData.get("ingredients"),
    steps: formData.get("steps"),
    memo: formData.get("memo"),
  };
}
