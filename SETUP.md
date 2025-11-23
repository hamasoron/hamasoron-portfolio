# セットアップガイド 🚀

このドキュメントでは、ポートフォリオサイトのセットアップと実行方法を説明します。

## 📋 前提条件

以下のソフトウェアがインストールされている必要があります：

- **Node.js**: 20.x以上
- **npm**: 10.x以上
- **Docker** (オプション): 最新版
- **Docker Compose** (オプション): 最新版

## 🚀 クイックスタート

### 1. 依存関係のインストール

```bash
cd hamasoron-portfolio
npm install
```

### 2. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

### 3. プロダクションビルド

```bash
# ビルド
npm run build

# プロダクションサーバーを起動
npm start
```

## 🐳 Dockerでの実行

### Docker Composeを使用

```bash
# ビルドして起動
docker-compose up -d

# ログを確認
docker-compose logs -f

# 停止
docker-compose down
```

### Dockerfileのみを使用

```bash
# イメージをビルド
docker build -t hamasoron-portfolio .

# コンテナを起動
docker run -p 3000:3000 hamasoron-portfolio
```

## ✏️ カスタマイズ

### プロフィール情報の変更

`app/data/profile.ts` を編集してください：

```typescript
export const profileData: ProfileData = {
  name: "あなたの名前",
  title: "あなたの役職",
  // ... その他の情報
};
```

### AWS設計原則の変更

`app/data/design-principles.ts` を編集してください。

### GitHubリンクの変更

以下のファイルでGitHub、Qiita、Zenn、メールアドレスのリンクを更新してください：

- `app/components/Hero.tsx`
- `app/components/Contact.tsx`

例:
```typescript
<a href="https://github.com/your-username" ...>
```

### スタイルのカスタマイズ

- グローバルスタイル: `app/globals.css`
- Tailwind設定: `tailwind.config.ts`

## 🌐 デプロイ

### Vercelへのデプロイ（推奨）

1. [Vercel](https://vercel.com)にサインアップ
2. GitHubリポジトリを接続
3. 自動デプロイが開始されます

または、CLIを使用：

```bash
npm install -g vercel
vercel
```

### 他のプラットフォーム

- **Netlify**: `netlify deploy`
- **AWS Amplify**: AWSコンソールから設定
- **自己ホスティング**: Dockerイメージを使用

## 🔧 トラブルシューティング

### ポート3000が使用中

別のポートを使用：

```bash
PORT=3001 npm run dev
```

### ビルドエラー

キャッシュをクリア：

```bash
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

### Dockerビルドエラー

ビルドキャッシュをクリア：

```bash
docker-compose down
docker system prune -a
docker-compose up --build
```

## 📱 モバイルでの確認

同じネットワーク上のモバイルデバイスから確認するには：

1. 開発サーバーを起動
2. ターミナルに表示される「Network」URLにアクセス
   - 例: `http://192.168.x.x:3000`

## 🔐 環境変数

将来的に環境変数が必要になった場合、`.env.local`ファイルを作成：

```bash
# .env.local
NEXT_PUBLIC_API_URL=https://api.example.com
```

## 📊 パフォーマンス最適化

### Lighthouseスコアの確認

1. Chrome DevToolsを開く
2. Lighthouseタブを選択
3. レポートを生成

### 画像の最適化

- WebP形式を使用
- Next.jsの`Image`コンポーネントを使用
- 適切なサイズにリサイズ

## 🆘 ヘルプ

問題が解決しない場合：

1. [Next.js ドキュメント](https://nextjs.org/docs)を参照
2. [GitHub Issues](https://github.com/your-repo/issues)で報告
3. メールでお問い合わせ

## 📝 チェックリスト

デプロイ前に以下を確認してください：

- [ ] プロフィール情報を更新
- [ ] GitHub/SNSリンクを更新
- [ ] メールアドレスを更新
- [ ] ビルドエラーがない
- [ ] モバイル表示を確認
- [ ] パフォーマンススコアを確認
- [ ] SEO設定を確認

---

**Happy Coding! 🎉**

