# プロジェクト構造 📁

このドキュメントでは、プロジェクトのディレクトリ構造とファイルの役割を説明します。

## 📂 ディレクトリ構造

```
hamasoron-portfolio/
├── 📁 app/                         # Next.js App Directory
│   ├── 📁 components/              # Reactコンポーネント
│   │   ├── Header.tsx              # ヘッダー・ナビゲーション
│   │   ├── Hero.tsx                # ヒーローセクション
│   │   ├── About.tsx               # 概要セクション
│   │   ├── Skills.tsx              # スキルセット・資格
│   │   ├── Projects.tsx            # プロジェクト経歴
│   │   ├── DesignPrinciples.tsx    # AWS設計原則
│   │   ├── Contact.tsx             # コンタクト
│   │   └── Footer.tsx              # フッター
│   ├── 📁 data/                    # データファイル
│   │   ├── profile.ts              # プロフィールデータ
│   │   └── design-principles.ts    # 設計原則データ
│   ├── 📁 types/                   # TypeScript型定義
│   │   └── index.ts                # 共通型定義
│   ├── globals.css                 # グローバルスタイル
│   ├── layout.tsx                  # ルートレイアウト
│   └── page.tsx                    # メインページ
├── 📁 public/                      # 静的ファイル
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
├── 📁 infrastructure/              # インフラストラクチャコード
│   ├── README.md                   # インフラドキュメント
│   └── 📁 terraform/               # Terraform設定（予定）
│       ├── main.tf                 # メインTerraform設定
│       ├── variables.tf            # 変数定義
│       ├── outputs.tf              # 出力定義
│       └── versions.tf             # バージョン制約
├── 📁 .github/                     # GitHub設定
│   └── 📁 workflows/               # GitHub Actions
│       └── ci.yml                  # CI/CDパイプライン
├── 📄 Dockerfile                   # Dockerイメージ設定
├── 📄 docker-compose.yml           # Docker Compose設定
├── 📄 .dockerignore                # Docker除外ファイル
├── 📄 .gitignore                   # Git除外ファイル
├── 📄 next.config.ts               # Next.js設定
├── 📄 tailwind.config.ts           # Tailwind CSS設定
├── 📄 tsconfig.json                # TypeScript設定
├── 📄 package.json                 # 依存関係
├── 📄 README.md                    # プロジェクト概要
├── 📄 SETUP.md                     # セットアップガイド
├── 📄 ROADMAP.md                   # 開発ロードマップ
└── 📄 PROJECT_STRUCTURE.md         # このファイル
```

## 📝 主要ファイルの説明

### アプリケーション

#### `app/page.tsx`
メインページのエントリーポイント。全てのセクションをインポートして表示します。

```typescript
import Header from './components/Header';
import Hero from './components/Hero';
// ... 他のコンポーネント
```

#### `app/layout.tsx`
アプリケーション全体のレイアウト。メタデータやフォント設定を含みます。

#### `app/globals.css`
グローバルスタイル定義。カスタムスクロールバーなどを含みます。

### コンポーネント

各コンポーネントは独立しており、再利用可能な設計になっています。

#### `Header.tsx`
- スクロールに応じた背景変更
- スムーズスクロールナビゲーション
- モバイルメニュー対応

#### `Hero.tsx`
- アニメーション付きタイトル
- ソーシャルリンク
- 資格バッジ

#### `About.tsx`
- プロフィール概要
- 主な成果の表示
- アニメーション付きカード

#### `Skills.tsx`
- スキルカテゴリ別表示
- アイコン付きスキルリスト
- 保有資格の一覧

#### `Projects.tsx`
- 展開可能なプロジェクトカード
- 担当業務と成果の詳細表示
- 技術タグ

#### `DesignPrinciples.tsx`
- AWS設計の5つの柱
- 具体的な実装例
- アイコン付きカード

#### `Contact.tsx`
- ソーシャルリンク
- 今後の目標

#### `Footer.tsx`
- トップへ戻るボタン
- コピーライト情報

### データ

#### `app/data/profile.ts`
プロフィール、スキル、資格、職務経歴などのデータを一元管理。

```typescript
export const profileData: ProfileData = {
  name: "...",
  title: "...",
  skills: [...],
  // ...
};
```

#### `app/data/design-principles.ts`
AWS設計原則のデータ。

```typescript
export const awsDesignPrinciples: DesignPrinciple[] = [
  // 設計原則のリスト
];
```

### 型定義

#### `app/types/index.ts`
TypeScriptの型定義を一元管理。

```typescript
export interface ProfileData { ... }
export interface Skill { ... }
export interface Project { ... }
// ...
```

### 設定ファイル

#### `next.config.ts`
Next.jsの設定。スタンドアロンビルドを有効化。

#### `tailwind.config.ts`
Tailwind CSSの設定（現在はデフォルト）。

#### `tsconfig.json`
TypeScriptコンパイラーの設定。

#### `package.json`
依存関係とスクリプトの定義。

### Docker

#### `Dockerfile`
マルチステージビルドによる最適化されたプロダクションイメージ。

#### `docker-compose.yml`
ローカル開発用のDocker Compose設定。

#### `.dockerignore`
Dockerビルドから除外するファイル。

### インフラストラクチャ

#### `infrastructure/terraform/`
将来的なAWSデプロイのためのTerraform設定（サンプル）。

#### `.github/workflows/ci.yml`
CI/CDパイプライン定義（GitHub Actions）。

## 🎨 スタイリング

### Tailwind CSS

このプロジェクトではTailwind CSS 4を使用しています。

- **ユーティリティクラス**: `bg-gradient-to-r`, `from-blue-600`, `to-purple-600`など
- **レスポンシブ**: `sm:`, `md:`, `lg:`などのブレークポイント
- **ダークモード**: `dark:`プレフィックスで対応

### グラデーション

主要なグラデーションカラー：
- ブルー→パープル: `from-blue-600 to-purple-600`
- ブルー→ピンク: `from-blue-600 via-purple-600 to-pink-600`

### アニメーション

Framer Motionを使用したアニメーション：
- フェードイン: `initial={{ opacity: 0 }}`
- スライド: `initial={{ y: 20 }}`
- スケール: `hover:scale-105`

## 📦 依存関係

### 主要なパッケージ

- **next**: 16.0.3 - Reactフレームワーク
- **react**: 19.2.0 - UIライブラリ
- **typescript**: ^5 - 型安全性
- **tailwindcss**: ^4 - CSSフレームワーク
- **framer-motion**: 最新 - アニメーション
- **lucide-react**: 最新 - アイコン
- **react-icons**: 最新 - アイコン

## 🔧 カスタマイズポイント

### データの更新

1. **プロフィール**: `app/data/profile.ts`を編集
2. **設計原則**: `app/data/design-principles.ts`を編集

### スタイルの変更

1. **グローバル**: `app/globals.css`を編集
2. **Tailwind**: `tailwind.config.ts`を編集
3. **コンポーネント**: 各コンポーネントのクラス名を変更

### 機能の追加

1. 新しいコンポーネントを`app/components/`に作成
2. `app/page.tsx`にインポート
3. 必要に応じて`app/types/index.ts`に型を追加

## 📚 ドキュメント

- **README.md**: プロジェクト概要と特徴
- **SETUP.md**: セットアップとトラブルシューティング
- **ROADMAP.md**: 今後の開発計画
- **PROJECT_STRUCTURE.md**: このファイル

## 🔍 コードの規約

### TypeScript

- 厳密な型チェックを有効化
- `interface`を使用した型定義
- `export`を明示的に記述

### React

- 関数コンポーネントを使用
- `'use client'`ディレクティブでクライアントコンポーネントを明示
- Hooksを適切に使用

### ファイル命名

- コンポーネント: PascalCase (`Hero.tsx`)
- データ: kebab-case (`profile.ts`)
- 設定ファイル: kebab-case (`next.config.ts`)

---

**Happy Coding! 🚀**

