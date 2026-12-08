# プロジェクト構成

## 配信ファイル

GitHub Pages の公開元は `docs/` です。このディレクトリ内の HTML・CSS・JavaScript を直接編集します。

| URL | ファイル | 内容 |
| --- | --- | --- |
| `/` | `docs/index.html` | ヒエログリフ変換 |
| `/table/` | `docs/table/index.html` | A–Z の対応表 |
| `/notes/` | `docs/notes/index.html` | 注意事項 |
| `/story/` | `docs/story/index.html` | 制作の経緯 |

- `docs/404.html` はサイト内でページが見つからない場合に表示します。
- `docs/css/` に共通スタイルと M PLUS 1p のフォント定義、`docs/fonts/` にフォントファイルがあります。
- `docs/js/screen.js` は変換画面の入力、コピー、詳細表示を操作します。
- `docs/js/convert.js` は `jaconv` で正規化・ひらがな化・ローマ字化してから大文字化し、A–Z をヒエログリフに置き換えます。
- `docs/js/vendor/` には `jaconv@1.1.2` の配布モジュールと MIT ライセンスを同梱しています。`dist/jaconv.mjs` を `jaconv.js` に改名し、ソースマップへの参照行を省いています。

## ローカルプレビューとテスト

`src/` にプレビューサーバーと Playwright のテストがあります。`src/tests/conversion-cases.json` は移行前のブラウザーで記録した変換結果です。GitHub Actions は `docs/` を配信して同じテストを実行します。実行手順は [README](README.md) を参照してください。
