# 判断メモ（docs/decisions）

大事な判断を短く残す場所。あとで TIL や Qiita のネタにもなる。

## 書き方

- ファイル名: `YYYY-MM-DD-<slug>.md`（例: `2026-12-15-rules-in-agents-md.md`）
- 中身は3行だけ

```md
- 決めたこと:
- 理由:
- 見直す条件:
```

## 例

`2026-12-15-rules-in-agents-md.md`

```md
- 決めたこと: ルールは AGENTS.md に一本化し、CLAUDE.md から読み込む
- 理由: Claude Code と Cursor で同じルールを使い、二重管理をなくすため
- 見直す条件: どちらかのツールが AGENTS.md を読まなくなったとき
```

秘密情報や個人情報は書かない。
