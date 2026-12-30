# honox-blog

ブログ「群青日和」（https://gunjobiyori.com）。HonoXで静的サイトを生成し、Cloudflare Workers（Static Assets）で配信する。

構成、ルーティング、移行用スクリプトの説明は [docs/architecture.md](docs/architecture.md) にある。構造を変えるときに読み、変えたら更新する。

## コマンド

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

<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Built-in Commands vs Scripts

`vp <name>` runs a built-in command. `vp run <name>` runs a `package.json` script or a `vite.config.ts` task. Scripts cannot overwrite built-ins, so `vp dev` and `vp run dev` may do different things. Check `package.json` and `vite.config.ts` first, and run `vp run <name>` when the project defines a script or task with that name.

## Tool Versions

Run `vp toolchain` to show versions and relationships in the active Vite+
release. Add a tool name to select part of the graph. For example, run
`vp toolchain vite`. Use `--global` to ignore the local `vite-plus` package. Use
`vp why <package>` to show the package-manager dependency graph.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to format, lint, type check and test changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.
- [ ] If setup, runtime, or package-manager behavior looks wrong, run `vp env doctor` and include its output when asking for help.

<!--VITE PLUS END-->
