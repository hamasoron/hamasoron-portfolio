# はじめに 🎉

**Modern Portfolio**へようこそ! このガイドでは、プロジェクトを素早く起動して、あなた自身のポートフォリオサイトとして使い始める方法を説明します。

## 🚀 5分でスタート

### ステップ 1: プロジェクトを開く

現在、プロジェクトは `C:\Users\henta\Desktop\hamasoron-portfolio` にあります。

### ステップ 2: 依存関係をインストール

ターミナルを開いて、以下を実行：

```bash
cd hamasoron-portfolio
npm install
```

### ステップ 3: 開発サーバーを起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開くと、ポートフォリオサイトが表示されます! 🎊

## ✏️ 次にすべきこと

### 1. プロフィール情報を更新

`app/data/profile.ts`を開いて、以下を更新してください：

```typescript
export const profileData: ProfileData = {
  name: "あなたの名前",  // ← ここを変更
  title: "あなたの役職",  // ← ここを変更
  summary: `あなたの経歴概要...`,  // ← ここを変更
  // ...
};
```

### 2. GitHubリンクを更新

以下のファイルで、あなたのGitHub、Qiita、Zennのリンクを更新：

**`app/components/Hero.tsx`** (35行目付近):
```typescript
<a href="https://github.com/your-username" ...>
```

**`app/components/Contact.tsx`** (19行目付近):
```typescript
{
  name: 'GitHub',
  url: 'https://github.com/your-username',  // ← ここを変更
  // ...
}
```

### 3. メールアドレスを更新

**`app/components/Hero.tsx`** と **`app/components/Contact.tsx`** の両方で：

```typescript
<a href="mailto:your-email@example.com" ...>
```

を、あなたのメールアドレスに変更してください。

### 4. 保存して確認

ファイルを保存すると、開発サーバーが自動的にリロードされます。
ブラウザで変更を確認してください!

## 📱 モバイルで確認

同じWi-Fiネットワークに接続されたスマートフォンから、
ターミナルに表示される「Network」URLにアクセスしてください：

```
- Local:   http://localhost:3000
- Network: http://192.168.x.x:3000  ← これをスマホで開く
```

## 🎨 デザインをカスタマイズ

### 色を変える

グラデーションの色を変更したい場合、各コンポーネントで以下のようなクラスを探して変更：

```typescript
className="bg-gradient-to-r from-blue-600 to-purple-600"
//                             ↑ ここを変更  ↑ ここを変更
```

利用可能な色：
- `blue-600`, `purple-600`, `pink-600`, `green-600`, `red-600`, など

### フォントを変える

`app/layout.tsx`で、フォントの設定を変更できます。

## 📸 スクリーンショット

実際のサイトは以下のようになります：

1. **Hero**: インパクトのあるトップセクション
2. **About**: 経歴の概要
3. **Skills**: 技術スタックと資格
4. **Projects**: プロジェクト経歴
5. **Design Principles**: AWS設計原則
6. **Contact**: 連絡先とSNS

## 🐳 Dockerで起動（オプション）

Dockerを使いたい場合：

```bash
docker-compose up -d
```

[http://localhost:3000](http://localhost:3000) で確認できます。

停止するには：

```bash
docker-compose down
```

## 📚 さらに詳しく

- **セットアップの詳細**: [SETUP.md](SETUP.md)を参照
- **プロジェクト構造**: [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)を参照
- **今後の計画**: [ROADMAP.md](ROADMAP.md)を参照

## ❓ よくある質問

### Q: 変更が反映されません

A: ブラウザをハードリフレッシュしてみてください（Ctrl + Shift + R）

### Q: ポート3000が使えません

A: 別のポートで起動できます：

```bash
PORT=3001 npm run dev
```

### Q: エラーが出ます

A: 以下を試してください：

```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## 🎓 学習リソース

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [TypeScript](https://www.typescriptlang.org/docs/)

## 🌟 次のステップ

プロジェクトが動いたら：

1. ✅ プロフィール情報を更新
2. ✅ リンクを更新
3. ✅ デザインをカスタマイズ
4. ✅ GitHubにプッシュ
5. ✅ Vercelでデプロイ（無料!）

## 🚀 デプロイ

準備ができたら、[Vercel](https://vercel.com)で無料デプロイ：

1. Vercelにサインアップ
2. GitHubリポジトリを接続
3. 「Deploy」をクリック
4. 完了! 🎉

---

**質問がありますか?** 

お気軽にお問い合わせください!

Happy Building! 🎊

