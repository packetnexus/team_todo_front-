# HELPME

Vite + Vue 3 + TypeScript プロジェクトの使い方メモです。

## セットアップ

```bash
npm install
```

## 開発サーバーの起動

```bash
npm run dev
```

起動後、表示される URL（既定は http://localhost:5173/）をブラウザで開きます。

## ビルド

```bash
npm run build     # 型チェック + 本番ビルド（出力先: dist/）
npm run preview   # ビルド結果をローカルで確認
```

## 使用ライブラリ

| ライブラリ | 説明 | 公式ドキュメント |
| --- | --- | --- |
| Vue 3 | UI フレームワーク | https://vuejs.org/ |
| Vite | 開発サーバー / ビルドツール | https://vite.dev/ |
| Vuetify | Material Design の UI コンポーネント集 | https://vuetifyjs.com/ |
| @mdi/font | Material Design Icons（アイコンフォント） | https://pictogrammers.com/library/mdi/ |
| vue-router | 画面遷移（ルーティング） | https://router.vuejs.org/ |
| @tanstack/vue-query | API 通信とサーバー状態のキャッシュ管理 | https://tanstack.com/query/latest/docs/framework/vue/overview |

> 注意: Vuetify / vue-router / VueQuery は install しただけで、`src/main.ts` への組み込み（`app.use(...)`）はまだ行っていません。各公式ドキュメントに従って設定してください。

## よくあるトラブルと対処法

### ポートが使用中で起動できない / 別ポートで起動する

Vite は 5173 が使用中だと自動で次のポートを使います。ポートを固定したい場合:

```bash
npm run dev -- --port 3000 --strictPort
```

Windows で 5173 を使っているプロセスを調べる:

```bash
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### node_modules を消してしまった / 依存関係が壊れた

```bash
npm install
```

それでも直らない場合は、完全に入れ直します。

```bash
rm -rf node_modules package-lock.json
npm install
```

### `node` / `npm` が見つからない

Node.js をインストールし、ターミナル（または Kiro / エディタ）を再起動して PATH を反映します。

```bash
node -v
npm -v
```

### 変更が画面に反映されない

開発サーバーを再起動（Ctrl+C のあと `npm run dev`）し、ブラウザをハードリロード（Ctrl+Shift+R）します。

### 型エラーでビルドが失敗する

`npm run build` は `vue-tsc` による型チェックを含みます。エラー表示のファイルと行を修正してください。
