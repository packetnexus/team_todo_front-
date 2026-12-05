---
inclusion: always
---

# プロジェクト構成

## ディレクトリ構造

```
team_todo_front/
├── public/                  # 静的ファイル
├── src/
│   ├── components/          # 再利用可能なUIコンポーネント
│   │   └── common/          # 汎用コンポーネント（ボタン、モーダル等）
│   ├── views/               # ページコンポーネント（ルーティング単位）
│   ├── composables/         # コンポーザブル（共通ロジック・状態操作）
│   ├── api/                 # API通信関連
│   │   ├── client.ts        # APIクライアント（共通設定）
│   │   └── queries/         # TanStack Queryのクエリ定義
│   ├── types/               # 型定義
│   ├── utils/               # ユーティリティ関数
│   ├── router/              # ルーティング設定（Vue Router）
│   ├── plugins/             # プラグイン設定（Vuetify等）
│   ├── App.vue              # アプリケーションルート
│   └── main.ts              # エントリーポイント
├── .kiro/
│   └── steering/            # Steeringルール
├── docs/                    # ドキュメント（API仕様書、画面定義書等）
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── HELPME.md
```

## 配置ルール

| ファイル種別 | 配置先 | 例 |
|------------|--------|-----|
| ページコンポーネント | `src/views/` | `TodoListView.vue` |
| 部品コンポーネント | `src/components/` | `TaskCard.vue` |
| 汎用コンポーネント | `src/components/common/` | `ConfirmDialog.vue` |
| コンポーザブル | `src/composables/` | `useTodos.ts` |
| API通信 | `src/api/queries/` | `todoQueries.ts` |
| 型定義 | `src/types/` | `todo.ts` |
| ユーティリティ | `src/utils/` | `dateFormat.ts` |
| ルーティング設定 | `src/router/` | `index.ts` |
| プラグイン設定 | `src/plugins/` | `vuetify.ts` |

## 命名規則（ファイル）

- ページコンポーネント: `{機能名}View.vue`（例: `TodoListView.vue`）
- 部品コンポーネント: `{コンポーネント名}.vue`（例: `TaskCard.vue`）
- コンポーザブル: `use{機能名}.ts`（例: `useTodos.ts`）
- API定義: `{リソース名}Queries.ts`（例: `todoQueries.ts`）
- 型定義: `{リソース名}.ts`（例: `todo.ts`）