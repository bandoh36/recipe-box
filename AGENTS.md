<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# recipe-box

親ワークスペースは `C:\Repository\Training`。地図は [`../../AGENTS.md`](../../AGENTS.md)。
置き場所は `app/recipe-box`。空ひな型は `TIL/_templates/ai-driven/`。

自分用のレシピ集約。Instagram / YouTube / Cookpad などのブックマークを、1か所の正にする。

## 正典

- 要件: `docs/requirements.md`
- 設計: `docs/architecture.md`
- 実装指示: `prompts/implement.md`

設計とコードが食い違ったら、先に設計書を直す。

## 守る制約

- 要件の「今回やらない」を頼まれても足さない
- 分量の正は保存した基準量。人分の表示は計算する。計算結果は保存しない
- 秘密は `.env` のみ。今回はキーを持たない
- 保存の正はローカルの `data/recipes.json`。シードは `data/recipes.seed.json`

## 作業の進め方

1. 変更する設計節を読む
2. 純関数なら失敗するテストを先に書く
3. 最小のコード変更をする
4. `npm test` と `npm run typecheck` を通す
5. 設計と実装がずれたら設計書も更新する

## 作業の進め方（Claude Code / Cursor 共通）

- やることは GitHub Issue に書く
- 新しいセッションの最初に `HANDOFF.md` と関係する Issue を読む
- 作業の区切りで必ずコミットし、`HANDOFF.md` を更新する（push は区切りのときだけでよい）
- 大事な判断は `docs/decisions/` に3行メモ（決めたこと・理由・見直す条件）で残す
- 秘密情報（APIキー、`.env`、トークン）や個人情報は、ファイルにもコミットにも書かない
- 1コミットは小さくする

Claude Code への指示の例: `docs/claude-prompts.md`
