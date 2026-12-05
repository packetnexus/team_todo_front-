---
inclusion: manual
---

# API仕様書生成ルール（フロントエンド向け）

## 目的

バックエンドのAPI仕様書・DD書・スキーマ定義を入力として、
フロントエンドが利用するOpenAPI 3.0形式のAPI仕様書（Swagger）を生成する。

## 出力先

- `docs/api_specs.yaml`

## 出力フォーマット

- OpenAPI 3.0（YAML形式）
- 全APIを1ファイルにまとめる
- 日本語でdescriptionを記述する

## 情報ソース

バックエンドプロジェクトの以下の資材を参照する。

### バックエンドプロジェクトのパス

```
E:\workspace\team-todo
```

### プロジェクト構成の参照

バックエンドプロジェクトの `.kiro/steering/structure.md` を読み込み、
各ドキュメントの配置先を把握した上で情報を収集すること。

### 情報ソースの優先順位

情報に矛盾がある場合は、以下の優先順位で採用する:

1. **API仕様書**（`docs/api/` 配下）— Request/Response/エラーの定義
2. **DD書**（存在する場合）— 処理の詳細・バリデーションルール
3. **スキーマ定義**（`docs/schema/` 配下）— テーブル構造・カラム型

### 収集する情報

各APIについて以下の情報を収集し、OpenAPI形式に変換する:

| 情報 | 参照先 | OpenAPIでの出力先 |
|------|--------|------------------|
| エンドポイント・メソッド | API仕様書の「概要」 | paths のキー |
| リクエストボディ | API仕様書の「Request > Body」 | requestBody.content.application/json.schema |
| パスパラメータ | API仕様書の「Request > パスパラメータ」 | parameters（in: path） |
| レスポンスボディ | API仕様書の「Response > Body」 | responses.200.content.application/json.schema |
| ステータスコード | API仕様書の「Response > Status Code」 | responses の各コード |
| 処理概要 | API仕様書の「処理概要」 | description |

## 変換ルール

### 型マッピング

| API仕様書の型 | OpenAPIの型 |
|--------------|-------------|
| string | type: string |
| int | type: integer, format: int32 |
| long | type: integer, format: int64 |
| boolean | type: boolean |
| datetime | type: string, format: date-time |
| object | type: object + properties定義 |
| object[] | type: array + items定義 |

### レスポンス構造

- 1件取得API: `result` オブジェクトでラップされている前提で定義する
- 複数件取得API: `results` 配列でラップされている前提で定義する

### エラーレスポンス

- 400（バリデーションエラー）/ 404（対象なし）/ 500（サーバーエラー）を共通定義する
- components.schemas にエラーレスポンスの共通スキーマを定義する

## 禁止事項

- API仕様書に記載のないAPIを追加しない
- フィールドの型をAPI仕様書と異なるものに変更しない
- 独自のフィールドを追加しない