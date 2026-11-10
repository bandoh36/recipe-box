import type { Ingredient } from "./types";

export function formatIngredient(ingredient: Ingredient): string {
  if (ingredient.amount == null) {
    return ingredient.unit ? `${ingredient.name} ${ingredient.unit}` : ingredient.name;
  }
  const amount = formatAmount(ingredient.amount);
  return ingredient.unit
    ? `${ingredient.name} ${amount} ${ingredient.unit}`
    : `${ingredient.name} ${amount}`;
}

export function formatAmount(amount: number): string {
  if (Number.isInteger(amount)) {
    return String(amount);
  }
  return String(amount);
}
