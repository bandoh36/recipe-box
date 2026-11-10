# 設計

要件の正は `docs/requirements.md`。ここの正は箱・流れ・失敗時。

## 箱

```
画面（Server Component / 小さな Client）
  → 純関数（search / scale / parse）
  → 保存（data/recipes.json）
```

- UI: 画面。計算の正にしない
- ドメイン: `src/lib/` の純関数。副作用を持たない。テストする
- 保存: ローカル JSON。シードは `data/recipes.seed.json`。実行時の正は `data/recipes.json`（gitignore）。無ければシードをコピーする

デプロイ先ではこの JSON は消える前提。今は通すための正。

## データの流れ

1. 一覧・詳細はサーバで JSON を読む
2. 絞り込みは `filterRecipes`。人分は `scaleIngredients`（表示時だけ）
3. 登録・改変は `parseRecipeDraft` を通してから書く。書くときは一時ファイル経由で置き換える

## 失敗時

| 出来事 | 振る舞い |
|--------|----------|
| ID がない | `notFound()` |
| バリデーション | サーバアクションがエラー文字を返す。保存しない |
| 保存失敗 | エラー文字。`recipes.json` は旧ファイルのまま |

## 今回の実装境界

- やる: 一覧・詳細・登録。人分スケール。元URLと媒体。メモと内容の改変。シード3件
- やらない: `docs/requirements.md` の「今回やらない」
