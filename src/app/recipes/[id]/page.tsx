import { notFound } from "next/navigation";
import { EditPanel } from "@/app/edit-panel";
import { ServingPanel } from "@/app/serving-panel";
import { getRecipe } from "@/lib/store";
import { SOURCE_MEDIA_LABEL } from "@/lib/types";

export default async function RecipeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const recipe = await getRecipe(id);
  if (!recipe) {
    notFound();
  }

  return (
    <article className="stack">
      <header className="detail-header">
        <h1>{recipe.title}</h1>
        <p className="muted">
          {recipe.genre} · {SOURCE_MEDIA_LABEL[recipe.sourceMedia]}
          {recipe.sourceUrl ? (
            <>
              {" · "}
              <a href={recipe.sourceUrl} target="_blank" rel="noopener noreferrer">
                元のページ
              </a>
            </>
          ) : null}
        </p>
      </header>

      <ServingPanel recipe={recipe} />

      <section>
        <h2>手順</h2>
        <ol className="steps">
          {recipe.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      {recipe.memo ? (
        <section>
          <h2>メモ</h2>
          <p>{recipe.memo}</p>
        </section>
      ) : null}

      <EditPanel recipe={recipe} />
    </article>
  );
}
