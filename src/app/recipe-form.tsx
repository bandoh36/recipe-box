"use client";

import { useActionState, useMemo, useState } from "react";
import {
  createRecipeAction,
  updateRecipeAction,
  type ActionState,
} from "@/app/actions";
import { SOURCE_MEDIA, SOURCE_MEDIA_LABEL, type Ingredient, type Recipe } from "@/lib/types";

type RecipeFormProps =
  | { mode: "create" }
  | { mode: "edit"; recipe: Recipe };

const initialIngredient: Ingredient = { name: "", amount: null, unit: "" };

export function RecipeForm(props: RecipeFormProps) {
  const isEdit = props.mode === "edit";
  const recipe = isEdit ? props.recipe : null;
  const action = isEdit ? updateRecipeAction : createRecipeAction;
  const [state, formAction, pending] = useActionState<ActionState, FormData>(action, {});
  const [ingredients, setIngredients] = useState<Ingredient[]>(
    recipe?.ingredients.length ? recipe.ingredients : [{ ...initialIngredient }],
  );
  const ingredientsJson = useMemo(() => JSON.stringify(ingredients), [ingredients]);

  return (
    <form action={formAction} className="stack">
      {isEdit ? <input type="hidden" name="id" value={props.recipe.id} /> : null}
      <input type="hidden" name="ingredients" value={ingredientsJson} />

      {state.error ? <p className="error">{state.error}</p> : null}

      <label className="field">
        タイトル
        <input name="title" defaultValue={recipe?.title ?? ""} required />
      </label>

      <div className="row">
        <label className="field">
          ジャンル
          <input name="genre" defaultValue={recipe?.genre ?? ""} placeholder="和食" />
        </label>
        <label className="field">
          基準の人数
          <input
            name="servingsBase"
            type="number"
            min={1}
            step={1}
            defaultValue={recipe?.servingsBase ?? 2}
            required
          />
        </label>
      </div>

      <div className="row">
        <label className="field">
          媒体
          <select name="sourceMedia" defaultValue={recipe?.sourceMedia ?? "other"}>
            {SOURCE_MEDIA.map((media) => (
              <option key={media} value={media}>
                {SOURCE_MEDIA_LABEL[media]}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          元リンク
          <input
            name="sourceUrl"
            type="url"
            defaultValue={recipe?.sourceUrl ?? ""}
            placeholder="https://"
          />
        </label>
      </div>

      <fieldset className="stack">
        <legend>食材</legend>
        {ingredients.map((ingredient, index) => (
          <div className="ingredient-row" key={index}>
            <input
              aria-label="食材名"
              placeholder="名前"
              value={ingredient.name}
              onChange={(event) =>
                updateIngredient(index, { ...ingredient, name: event.target.value })
              }
            />
            <input
              aria-label="分量"
              placeholder="量"
              inputMode="decimal"
              value={ingredient.amount ?? ""}
              onChange={(event) =>
                updateIngredient(index, {
                  ...ingredient,
                  amount: event.target.value === "" ? null : Number(event.target.value),
                })
              }
            />
            <input
              aria-label="単位"
              placeholder="単位 / 適量"
              value={ingredient.unit}
              onChange={(event) =>
                updateIngredient(index, { ...ingredient, unit: event.target.value })
              }
            />
            {ingredients.length > 1 ? (
              <button type="button" className="linkish" onClick={() => removeIngredient(index)}>
                削除
              </button>
            ) : null}
          </div>
        ))}
        <button type="button" className="linkish" onClick={addIngredient}>
          食材を足す
        </button>
      </fieldset>

      <label className="field">
        手順（1行が1ステップ）
        <textarea name="steps" rows={8} defaultValue={recipe?.steps.join("\n") ?? ""} required />
      </label>

      <label className="field">
        メモ
        <textarea name="memo" rows={3} defaultValue={recipe?.memo ?? ""} />
      </label>

      <button type="submit" disabled={pending}>
        {pending ? "保存中…" : isEdit ? "内容を保存" : "登録する"}
      </button>
    </form>
  );

  function updateIngredient(index: number, next: Ingredient) {
    setIngredients((current) => current.map((row, i) => (i === index ? next : row)));
  }

  function addIngredient() {
    setIngredients((current) => [...current, { ...initialIngredient }]);
  }

  function removeIngredient(index: number) {
    setIngredients((current) => current.filter((_, i) => i !== index));
  }
}
