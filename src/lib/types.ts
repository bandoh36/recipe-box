export const SOURCE_MEDIA = ["instagram", "youtube", "cookpad", "other"] as const;

export type SourceMedia = (typeof SOURCE_MEDIA)[number];

export const SOURCE_MEDIA_LABEL: Record<SourceMedia, string> = {
  instagram: "Instagram",
  youtube: "YouTube",
  cookpad: "Cookpad",
  other: "その他",
};

export type Ingredient = {
  name: string;
  amount: number | null;
  unit: string;
};

export type Recipe = {
  id: string;
  title: string;
  sourceUrl: string | null;
  sourceMedia: SourceMedia;
  genre: string;
  servingsBase: number;
  ingredients: Ingredient[];
  steps: string[];
  memo: string;
  createdAt: string;
  updatedAt: string;
};

export function isSourceMedia(value: string): value is SourceMedia {
  return (SOURCE_MEDIA as readonly string[]).includes(value);
}
