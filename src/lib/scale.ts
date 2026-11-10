import type { Ingredient } from "./types";

export function scaleAmount(
  amount: number | null,
  servingsBase: number,
  servingsTarget: number,
): number | null {
  if (amount == null) {
    return null;
  }
  if (servingsBase < 1 || servingsTarget < 1) {
    throw new RangeError("servings must be >= 1");
  }
  return roundAmount((amount * servingsTarget) / servingsBase);
}

export function scaleIngredients(
  ingredients: Ingredient[],
  servingsBase: number,
  servingsTarget: number,
): Ingredient[] {
  return ingredients.map((ingredient) => ({
    ...ingredient,
    amount: scaleAmount(ingredient.amount, servingsBase, servingsTarget),
  }));
}

function roundAmount(value: number): number {
  return Math.round(value * 1000) / 1000;
}
