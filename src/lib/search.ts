import type { Recipe } from "./types";

export type RecipeFilter = {
  query?: string;
  genre?: string;
};

export function filterRecipes(recipes: Recipe[], filter: RecipeFilter): Recipe[] {
  const query = normalize(filter.query);
  const genre = normalize(filter.genre);

  return recipes.filter((recipe) => {
    if (genre && normalize(recipe.genre) !== genre) {
      return false;
    }
    if (!query) {
      return true;
    }
    const haystack = [
      recipe.title,
      recipe.genre,
      recipe.memo,
      ...recipe.ingredients.map((ingredient) => ingredient.name),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  });
}

export function uniqueGenres(recipes: Recipe[]): string[] {
  return [...new Set(recipes.map((recipe) => recipe.genre).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b, "ja"),
  );
}

function normalize(value?: string): string {
  return (value ?? "").trim().toLowerCase();
}
