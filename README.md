# hieroglypher
なんちゃってヒエログリフ変換

GitHub Pages は `docs/` の静的ファイルをそのまま配信します。プレビューとテストには Node.js 24 を使います。

## プレビュー

```sh
node src/tests/serve.mjs
```

[ヒエログリファーを開く](http://127.0.0.1:4173/)

## テスト

プレビューサーバーを停止してから実行します。

```sh
cd src
npm ci
npx playwright install chromium
npm test
```

インストール済みの Chromium 系ブラウザーを使う場合は、環境変数 `PLAYWRIGHT_EXECUTABLE_PATH` に実行ファイルを指定できます。

ページとファイルの対応は [プロジェクト構成](STRUCTURE.md) を参照してください。
