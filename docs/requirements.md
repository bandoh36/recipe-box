# 要件

## 目的

レシピの情報が Instagram、YouTube、Cookpad などに散らばり、どこにブックマークしたか分からなくなる。このアプリは、自分用のレシピの正を1か所にする。

見る・探す・登録する。元の媒体へ戻れるように、リンクと媒体名を持つ。

## 制約

- 利用者: 自分だけ
- 期間: 通すこと。見た目の完成度ではない
- 技術: Next.js / TypeScript。新しい FW を足さない。DB はまだ載せない

## 今回やらない

先に書く。頼まれても実装しない。

- カレンダー、食べた日、回数
- インスタ / YouTube / Cookpad からの自動抽出
- 画像アップロード
- ログイン、公開、共有
- 原本と自分版の履歴
- Supabase への永続化（必要になってから）

## 画面

| 画面 | できること |
|------|------------|
| 一覧 `/` | レシピを並べる。食材名・ジャンル・タイトルで絞る |
| 詳細 `/recipes/[id]` | 手順と分量を出す。人分を変えると分量だけ張り替わる。メモと内容の改変 |
| 登録 `/recipes/new` | 新規追加。元URLと媒体を付けられる |

初期データはシード JSON。追加は画面からか、同じ型に AI / 手で足す。抽出ロジックは作らない。

## データ

- Recipe: id, title, sourceUrl, sourceMedia, genre, servingsBase, ingredients, steps, memo, createdAt, updatedAt
- Ingredient: name, amount（数値。適量は null）, unit
- sourceMedia: `instagram` / `youtube` / `cookpad` / `other`
- 人分後の分量: 保存しない。表示時に `amount * target / servingsBase`

## 失敗時

- 見つからない: 詳細は 404
- 入力が足りない: タイトル必須、人数は1以上、食材は名前が1行以上。フォームにエラーを返す
- 保存に失敗: エラー文を返す。途中のファイルは正にしない
