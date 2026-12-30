# Honox Blog リポジトリ構成説明書 (GEMINI.md)

本リポジトリは、**HonoX**（Hono + Vite）と **Cloudflare Workers（Static Assets）/ cf CLI** を用いて構築された、静的サイト生成（SSG）ベースのブログプロジェクトです。

---

## 🚀 プロジェクト概要
- **ブログ名**: 群青日和
- **URL**: [https://gunjobiyori.com](https://gunjobiyori.com)
- **特徴**: MDXを使用したブログ記事管理、自動OGP画像生成、静的サイト生成 (SSG)、Tailwind CSS + DaisyUI によるスタイリング。

---

## 🛠️ 技術スタック

### コアフレームワーク & ランタイム
- **Hono & HonoX**: 軽量かつ高速なWebフレームワーク。HonoXによるファイルベースルーティングを採用。
- **Hono JSX**: サーバーサイドおよびSSG用の軽量JSXレンダラー（React依存なし）。
- **Vite & @hono/vite-ssg**: ビルドツールおよびSSG（静的サイト生成）プラグイン。

### マークダウン (MDX) 関連
- **@mdx-js/rollup**: MDXファイルのRollupビルド。
- **remark-frontmatter / remark-gfm / remark-mdx-frontmatter**: MDXのメタデータ（Frontmatter）や拡張Markdown記法のサポート。

### デザイン & スタイリング
- **Tailwind CSS (v4)** / **daisyUI (v5)**: ユーティリティファーストCSSとコンポーネントライブラリ。CSSベースのレスポンシブナビゲーションを採用（Zero JS）。

### OGP画像生成
- **satori & @resvg/resvg-js**: JSX / HTMLからSVGを経由してPNG形式のOGP画像を動的に生成。

### ホスティング & デプロイ
- **Cloudflare CLI (`cf`)**: Cloudflare Workers（Static Assets）へのデプロイ用。

---

## 📂 ディレクトリ構成

```text
honox-blog/
├── .vscode/               # VS Code設定ファイル
├── app/                   # アプリケーションのメインソースコード
│   ├── client.ts          # クライアントサイドのエントリポイント
│   ├── server.ts          # サーバーサイド（ビルド時等）のエントリポイント
│   ├── global.css         # グローバルCSSスタイル（Tailwind/DaisyUIのインポート）
│   ├── global.d.ts        # グローバル型定義（PostFrontmatter等）
│   ├── components/        # 共通React/JSXコンポーネント
│   │   ├── category.tsx   # カテゴリ表示用タグ
│   │   ├── footer.tsx     # フッター
│   │   ├── gravatar.tsx   # アバター画像表示用
│   │   ├── header.tsx     # ヘッダー（レスポンシブナビゲーション）
│   │   ├── hero.tsx       # ヒーローエリア
│   │   ├── image.tsx      # 画像表示・最適化コンポーネント（遅延読み込み、キャプション対応）
│   │   ├── pagination.tsx # ページネーションコントロール
│   │   ├── post-card-list.tsx # 記事カードリスト
│   │   └── post-card.tsx  # 個別の記事カード
│   ├── constants/         # 定数定義
│   │   └── config.ts      # サイト設定（タイトル、説明、ページネーション数など）
│   ├── lib/               # ヘルパーライブラリ
│   │   ├── posts.ts       # MDX記事一覧の読み込み、ソート、フィルタリング、ページネーションロジック
│   │   └── utils.ts       # ユーティリティ関数（View Transitions等）
│   ├── routes/            # ファイルベースのルーティング設計
│   │   ├── _404.tsx       # 404 エラーハンドラ
│   │   ├── _error.tsx     # エラーハンドラ
│   │   ├── _middleware.ts # ミドルウェア（セキュリティヘッダー、MDXコンポーネントバインド）
│   │   ├── _renderer.tsx  # メインレイアウトテンプレート（メタタグ、OGP、GAスクリプト）
│   │   ├── index.tsx      # トップページ（ブログ記事一覧とページネーション）
│   │   ├── rss.xml.ts     # RSSフィード生成
│   │   ├── categories/    # カテゴリごとの記事一覧ルーティング
│   │   │   ├── index.tsx  # カテゴリ一覧
│   │   │   └── [category].tsx # 特定カテゴリの記事一覧
│   │   ├── fixed/         # 固定ページ用（aboutなど）
│   │   │   ├── _renderer.tsx
│   │   │   ├── about.mdx
│   │   │   └── werewolf-archives.mdx
│   │   ├── og/            # 動的OGP画像生成ルーティング
│   │   │   └── [slug].tsx  # 各記事に対応するOGP画像の動的生成・出力
│   │   ├── page/          # ページネーション用ルーティング
│   │   │   └── [page].tsx
│   │   └── posts/         # 個別のブログ記事（MDX）ディレクトリ
│   │       ├── _renderer.tsx # 記事ページ専用レイアウト
│   │       └── *.mdx      # 記事データ本体 (日付-タイトル.mdx形式)
│   └── types/             # 共通型定義
│       └── post.ts        # 記事データ・Frontmatterメタデータの統合型定義
├── test/                  # ユニットテスト & 契約回帰テスト
│   ├── image.test.ts      # 画像コンポーネントのテスト
│   ├── posts.test.ts      # 記事データ取得・検索・ページネーションのテスト
│   ├── routes.test.ts     # ルーティングおよびページ描画のテスト
│   └── rss.test.ts        # RSSフィードXML生成のテスト
├── public/                # 静的アセット（画像、フォント、Favicon等）
├── dist/                  # ビルド成果物の出力先
├── package.json           # プロジェクト依存関係とスクリプト
├── cloudflare.config.ts   # Cloudflare Workers設定ファイル
└── vite.config.ts         # Viteの設定ファイル（HonoX、SSG、MDXプラグイン設定）
```

---

## 💻 動作コマンド

パッケージ管理とランタイムツールの実行には、[mise](https://mise.jdx.dev/) と `pnpm` を使用します。

### ツールのセットアップ
リポジトリで定義されたツール（pnpm等）をインストールします。
```bash
mise install
```

### パッケージのインストール
```bash
mise exec -- pnpm i --frozen-lockfile
```
または、`mise` が有効なシェル環境であれば `pnpm i --frozen-lockfile` でも実行可能です。

### ローカル開発サーバーの起動
Vite 開発サーバーを起動し、ホットリロード有効で動作します。
```bash
mise exec -- pnpm run dev
```

### 静的サイト生成 (SSG) ビルド
クライアントアセットとサーバーサイド（SSG）のビルドを実行します。
```bash
mise exec -- pnpm run build
```

### テスト実行 & 静的検査
```bash
mise exec -- vp check
mise exec -- vp test
```

### ローカルプレビュー
ビルド済みの `dist/` を `vp preview` で配信します。`_headers`、`_redirects`、404ページの挙動は再現しません。
```bash
mise exec -- pnpm run preview
```

### デプロイ
ビルドを走らせた後、`cf deploy ./dist` で Cloudflare Workers にデプロイします。初回は `pnpm exec cf auth login` でログインします。
```bash
mise exec -- pnpm run deploy
```

---

## 🛠️ 移行・画像処理用スクリプト

プロジェクトのルートディレクトリには、WordPress等からの移行や、画像の最適化を補助するシェルスクリプトおよびRubyスクリプトが用意されています。

1. **`md_convert.sh`** (シェルスクリプト)
   - `app/routes/posts/` 内の `.md` ファイルを検出し、ファイル名を `YYYY-MM-DD-filename.md` から `YYYYMMDD-filename.mdx` にリネームして拡張子を `.mdx` に変換します。

2. **`image_replace.rb`** (Rubyスクリプト)
   - MDXファイル内のMarkdown画像記法（例: `![alt](images/filename-widthxheight.ext)`）を正規表現で走査し、WebPへの画像パス（`/static/images/`）と、適切なHTML `<img>` タグ（`width`/`height` 属性付き）に一括置換します。

3. **`optimize_images.sh`** (シェルスクリプト)
   - `public/static/images` 配下の JPG/JPEG/PNG 画像を `optimizt` ツールを用いて WebP 形式に一括変換し、元のファイルを削除します。

4. **`convert-img-to-markdown.sh`** (シェルスクリプト)
   - MDXファイル内の `<img>` タグを、Markdown形式の画像リンクを `<a>` タグでラップした構造（`<a href="src">![alt](src)</a>`）に変換します。
