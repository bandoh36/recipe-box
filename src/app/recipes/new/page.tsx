import { RecipeForm } from "@/app/recipe-form";

export default function NewRecipePage() {
  return (
    <div className="stack">
      <h1>レシピを登録</h1>
      <p className="muted">分量は基準の人数で入れてください。詳細で人分を変えられます。</p>
      <RecipeForm mode="create" />
    </div>
  );
}
