"use client";

import { useMemo, useState } from "react";
import { formatIngredient } from "@/lib/format";
import { scaleIngredients } from "@/lib/scale";
import type { Recipe } from "@/lib/types";

export function ServingPanel({ recipe }: { recipe: Recipe }) {
  const [servings, setServings] = useState(recipe.servingsBase);
  const scaled = useMemo(
    () => scaleIngredients(recipe.ingredients, recipe.servingsBase, servings),
    [recipe.ingredients, recipe.servingsBase, servings],
  );

  return (
    <section className="stack">
      <div className="serving-controls">
        <span>人数</span>
        <button type="button" onClick={() => setServings((n) => Math.max(1, n - 1))} aria-label="減らす">
          −
        </button>
        <input
          type="number"
          min={1}
          value={servings}
          onChange={(event) => {
            const n = Number(event.target.value);
            if (Number.isInteger(n) && n >= 1) {
              setServings(n);
            }
          }}
        />
        <button type="button" onClick={() => setServings((n) => n + 1)} aria-label="増やす">
          ＋
        </button>
        <span className="muted">基準 {recipe.servingsBase} 人分</span>
      </div>
      <ul className="ingredients">
        {scaled.map((ingredient, index) => (
          <li key={`${ingredient.name}-${ingredient.unit}-${index}`}>{formatIngredient(ingredient)}</li>
        ))}
      </ul>
    </section>
  );
}
