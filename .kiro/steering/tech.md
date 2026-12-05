---
inclusion: always
---

# 技術スタック

| カテゴリ | 技術 | バージョン |
|----------|------|-----------|
| ビルドツール | Vite | 6.x |
| 言語 | TypeScript | 5.x |
| UIフレームワーク | Vue | 3.x |
| UIライブラリ | Vuetify（または PrimeVue / なし） | 3.x |
| ルーティング | Vue Router | 4.x |
| API通信 | TanStack Query (`@tanstack/vue-query`) | 5.x |
| パッケージマネージャ | npm | - |

# コーディング規約

## 基本ルール

- 全てのコンポーネントは `<script setup lang="ts">` を用いたComposition API + TypeScriptで記述する
- `any` 型の使用は禁止。必ず適切な型を定義する
- コンポーネントの `props`（`defineProps`）や `emits`（`defineEmits`）には必ず型定義（`interface` / `type`）を行う
- 未使用のimportやコメントアウトされたコードは残さない

## 命名規則

| 対象 | 規則 | 例 |
|------|------|-----|
| コンポーネント | PascalCase | `TodoList.vue`, `TaskCard.vue` |
| コンポーザブル（カスタムフック） | `use` 始まりのcamelCase | `useTodos.ts`, `useAuth.ts` |
| 関数・変数 | camelCase | `fetchTodos`, `isLoading` |
| 型・interface | PascalCase | `Todo`, `CreateTodoRequest` |
| 定数 | UPPER_SNAKE_CASE | `API_BASE_URL` |
| ファイル名（その他） | camelCase.ts | `apiClient.ts` |

## コンポーネント設計

- 1ファイル1コンポーネントを原則とする（`.vue` 単一ファイルコンポーネント / SFC）
- ページコンポーネント（`views/` や `pages/`）と部品コンポーネント（`components/`）を分離する
- ビジネスロジックやリアクティブな状態操作はコンポーザブル（`composables/`）に切り出す
- UIライブラリ（Vuetify等）のコンポーネントを優先的に使用し、独自CSSは最小限にする

## API通信

- TanStack Query（`useQuery` / `useMutation`）を使用する。コンポーネント内で直接 `fetch` や `axios` を呼ばない
- APIクライアントは共通モジュールに集約する
- エラーハンドリングは共通で行う