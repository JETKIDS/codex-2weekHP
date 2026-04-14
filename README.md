# スローライフキャンペーン HP

## 開発起動

```bash
npm install
npm run dev
```

## 環境変数

`.env.local` を作成し、以下を設定してください。

```env
GMAIL_USER=your_gmail_address@gmail.com
GMAIL_APP_PASSWORD=your_16_char_app_password
NOTIFY_TO=your_receive_address@gmail.com
LEADS_DB_PATH=./leads.db
SAVE_LEADS_TO_DB=false
```

### Gmail設定のポイント

- Googleアカウントの2段階認証を有効化
- 「アプリパスワード」を発行
- `GMAIL_APP_PASSWORD` に16桁の文字列を設定

## 仕様

- レスポンシブ対応（PC/スマホ）
- 入力フォームから申し込み
- メールアドレスは必須
- 希望商品をチェックボックスで複数選択し、各商品の本数を入力
- 週あたり本数の合計は最大14本
- 送信時に Gmail へ通知
- 申込者へ自動返信メールを送信
- 同時に SQLite (`leads.db`) に保存

## 公開準備（Vercel）

1. Vercelにログインし、プロジェクトをリンク
2. Environment Variables に以下を設定
   - `GMAIL_USER`
   - `GMAIL_APP_PASSWORD`
   - `NOTIFY_TO`
   - `LEADS_DB_PATH`（任意。Vercelでは未指定時 `/tmp/leads.db`）
3. デプロイ実行

```bash
npx vercel --prod --yes
```

### DB保存の注意

- 今回の初回公開は `SAVE_LEADS_TO_DB=false` で運用（メール通知のみ）
- DB保存を有効化する場合は `SAVE_LEADS_TO_DB=true` を設定
- ローカル開発では `leads.db` に永続保存されます。
- Vercelの `/tmp` は永続ストレージではないため、申込データの恒久保存には外部DB（例: Neon / Supabase / PostgreSQL）を推奨します。

## リリース前チェック

- フォーム送信後、管理者通知メールが届く
- 申込者に自動返信メールが届く
- 商品選択と本数合計14本制限が正常に動く
- スマホ表示で入力がしやすい
