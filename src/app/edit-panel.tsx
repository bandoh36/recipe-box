"use client";

import { useState } from "react";
import { RecipeForm } from "@/app/recipe-form";
import type { Recipe } from "@/lib/types";

export function EditPanel({ recipe }: { recipe: Recipe }) {
  const [open, setOpen] = useState(false);

  return (
    <details
      onToggle={(event) => {
        setOpen(event.currentTarget.open);
      }}
    >
      <summary>内容を直す</summary>
      {open ? <RecipeForm mode="edit" recipe={recipe} /> : null}
    </details>
  );
}
