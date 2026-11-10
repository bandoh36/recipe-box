import Link from "next/link";
import { filterRecipes, uniqueGenres } from "@/lib/search";
import { listRecipes } from "@/lib/store";
import { SOURCE_MEDIA_LABEL } from "@/lib/types";

type Search = { q?: string; genre?: string };

export default async function Home({ searchParams }: { searchParams: Promise<Search> }) {
  const params = await searchParams;
  const recipes = await listRecipes();
  const filtered = filterRecipes(recipes, { query: params.q, genre: params.genre });
  const genres = uniqueGenres(recipes);

  return (
    <div>
      <h1>レシピ一覧</h1>
      <form className="search-form" action="/" method="get">
        <input
          name="q"
          defaultValue={params.q ?? ""}
          placeholder="食材・タイトル・ジャンル"
          aria-label="検索"
        />
        <select name="genre" defaultValue={params.genre ?? ""} aria-label="ジャンル">
          <option value="">すべてのジャンル</option>
          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
        <button type="submit">探す</button>
      </form>

      {filtered.length === 0 ? (
        <p className="empty">該当するレシピがありません。</p>
      ) : (
        <ul className="recipe-list">
          {filtered.map((recipe) => (
            <li key={recipe.id}>
              <Link className="recipe-card" href={`/recipes/${recipe.id}`}>
                <h2>{recipe.title}</h2>
                <p className="muted">
                  {recipe.genre} · {SOURCE_MEDIA_LABEL[recipe.sourceMedia]} · 基準{" "}
                  {recipe.servingsBase} 人分
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
