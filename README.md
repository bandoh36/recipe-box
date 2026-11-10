# recipe-box

自分用のレシピ集約。散らばったブックマークを1か所の正にする。

学習用。AI駆動の通し（指示 → 実装 → lint/test）の題材。

## 正典

- 要件: `docs/requirements.md`
- 設計: `docs/architecture.md`
- エージェント: `AGENTS.md`

## 動かす

```bash
npm install
npm test
npm run typecheck
npm run dev
```

- 一覧: http://localhost:3000
- 登録: http://localhost:3000/recipes/new

`data/recipes.json` は初回にシードから作る。git に入れない。
