# Cloud Engineer Portfolio 🚀

モダンでプロフェッショナルなクラウドエンジニア・SREのポートフォリオサイトです。

## 🌟 特徴

- **モダンなデザイン**: Tailwind CSSを使用した美しいグラデーションとアニメーション
- **レスポンシブ対応**: モバイル、タブレット、デスクトップに完全対応
- **高速**: Next.js 16の最新機能を活用
- **TypeScript**: 型安全な開発
- **Docker対応**: コンテナ化されたデプロイメント
- **アニメーション**: Framer Motionによるスムーズなアニメーション

## 📋 技術スタック

### フロントエンド
- **Next.js 16** - React フレームワーク
- **TypeScript** - 型安全な開発
- **Tailwind CSS 4** - ユーティリティファーストCSS
- **Framer Motion** - アニメーションライブラリ
- **Lucide React & React Icons** - アイコンライブラリ

### インフラ・デプロイ
- **Docker** - コンテナ化
- **Docker Compose** - マルチコンテナ管理

### 将来の拡張予定
- **AWS** - クラウドホスティング
- **Terraform** - インフラストラクチャのコード化
- **GitHub Actions** - CI/CDパイプライン
- **ECS Fargate** - コンテナオーケストレーション

## 🚀 セットアップ

### 前提条件

- Node.js 20.x以上
- npm または yarn

### インストール

```bash
# リポジトリをクローン
git clone <repository-url>
cd hamasoron-portfolio

# 依存関係をインストール
npm install

# 開発サーバーを起動
npm run dev
```

開発サーバーは [http://localhost:3000](http://localhost:3000) で起動します。

### ビルド

```bash
# プロダクションビルド
npm run build

# プロダクションサーバーを起動
npm start
```

## 🐳 Docker

### Docker Composeで起動

```bash
# イメージをビルドして起動
docker-compose up -d

# ログを確認
docker-compose logs -f

# 停止
docker-compose down
```

### Dockerfileのみで起動

```bash
# イメージをビルド
docker build -t hamasoron-portfolio .

# コンテナを起動
docker run -p 3000:3000 hamasoron-portfolio
```

## 📁 プロジェクト構造

```
hamasoron-portfolio/
├── app/
│   ├── components/        # Reactコンポーネント
│   │   ├── Header.tsx     # ヘッダーナビゲーション
│   │   ├── Hero.tsx       # ヒーローセクション
│   │   ├── About.tsx      # 概要セクション
│   │   ├── Skills.tsx     # スキルセット
│   │   ├── Projects.tsx   # プロジェクト経歴
│   │   ├── DesignPrinciples.tsx  # AWS設計原則
│   │   ├── Contact.tsx    # コンタクト
│   │   └── Footer.tsx     # フッター
│   ├── data/              # データファイル
│   │   ├── profile.ts     # プロフィールデータ
│   │   └── design-principles.ts  # 設計原則データ
│   ├── types/             # TypeScript型定義
│   │   └── index.ts
│   ├── globals.css        # グローバルスタイル
│   ├── layout.tsx         # ルートレイアウト
│   └── page.tsx           # メインページ
├── public/                # 静的ファイル
├── Dockerfile             # Docker設定
├── docker-compose.yml     # Docker Compose設定
├── next.config.ts         # Next.js設定
├── tailwind.config.ts     # Tailwind CSS設定
├── tsconfig.json          # TypeScript設定
└── package.json           # 依存関係
```

## 🎨 カスタマイズ

### プロフィール情報の編集

`app/data/profile.ts` を編集して、あなたの情報を追加・変更できます：

- 名前、役職
- スキルセット
- 資格
- プロジェクト経歴

### AWS設計原則の編集

`app/data/design-principles.ts` を編集して、設計原則を追加・変更できます。

### スタイルのカスタマイズ

- `app/globals.css` - グローバルスタイル
- `tailwind.config.ts` - Tailwindの設定

## 🌐 デプロイ

### Vercelへのデプロイ

```bash
# Vercel CLIをインストール
npm install -g vercel

# デプロイ
vercel
```

### AWSへのデプロイ（予定）

将来的には以下の方法でAWSにデプロイ可能になります：

1. **ECS Fargate** - Dockerコンテナをデプロイ
2. **Terraform** - インフラをコード化
3. **GitHub Actions** - 自動デプロイメント

詳細は今後追加予定です。

## 📚 セクション概要

### 1. Hero
- キャッチーなタイトルとサブタイトル
- ソーシャルリンク（GitHub, Qiita, Zenn, Email）
- 主要な資格バッジ

### 2. About
- 経歴概要
- 主な成果
- 専門領域

### 3. Skills
- 技術スタック（クラウド、IaC、CI/CD、コンテナ、監視、プログラミング、データベース、ネットワーク）
- 保有資格の一覧

### 4. Projects
- 職務経歴の詳細
- プロジェクトごとの担当業務と成果
- 使用技術のタグ

### 5. Design Principles
- AWS設計における5つの柱
  - 可用性・信頼性
  - セキュリティ
  - コスト最適化
  - 拡張性・柔軟性
  - 運用保守性

### 6. Contact
- GitHub、Qiita、Zenn、メールへのリンク
- 今後の目標

## 🔧 トラブルシューティング

### ビルドエラー

```bash
# node_modulesを削除して再インストール
rm -rf node_modules package-lock.json
npm install
```

### スタイルが反映されない

```bash
# Tailwindのキャッシュをクリア
npm run build
```

## 📝 ライセンス

このプロジェクトはMITライセンスの下で公開されています。

## 🤝 貢献

プルリクエストを歓迎します！大きな変更の場合は、まずissueを開いて変更内容を議論してください。

## 📞 お問い合わせ

ご質問やフィードバックがありましたら、お気軽にご連絡ください：

- GitHub: [あなたのGitHub]
- Email: your-email@example.com

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
