# 次回セッション用プロンプト

以下を次回のセッション開始時にそのまま渡すか、`@NEXT_SESSION_PROMPT.md` として指示してください。

```text
前回セッションで依存ライブラリの最新化、ビルド警告の解消、Tailwind CSS v4 と daisyUI v5 への移行、Cloudflare Pages へのデプロイまで完了済みです。本リポジトリの残作業を以下の手順で実施してください。

1. 不要なレガシー設定ファイルの削除
   `package-lock.json`、`biome.json`、`components.json` が現在の Vite+ および pnpm 環境で参照されていないことを確認したうえで、`git rm package-lock.json biome.json components.json` で削除してください。

2. CSS ユーティリティ整理と Header 重複解消
   - `app/components/category.tsx` と `app/components/footer.tsx` に残っている未定義クラス `text-muted-foreground` を、Tailwind CSS v4 で有効な色クラス（`text-gray-500` など）に置き換えてください。
   - `app/global.css` の `.markdown kbd` に指定されている `py-5` が意図した表示になっているか確認し、過大な場合は適切なパディングへ調整してください。
   - `app/components/header.tsx` でモバイル用メニューとデスクトップ用メニューに重複している `NAV_ITEMS.map` の描画ロジックを共通関数または変数へまとめてください。

3. 本番キャッシュ設定の見直しとブラウザ実機での UI 回帰確認
   - `public/_headers` で `/static/*` に `immutable`（`max-age=31536000`）が設定されている一方、`vite.config.ts` が `static/client.js` と `static/assets/global.css` をハッシュなしファイル名で出力するため、デプロイ直後に `gunjobiyori.com` で旧キャッシュ（`cf-cache-status: HIT`）が返る事象を確認済みです。`public/_headers` のキャッシュ対象見直しまたはマニフェスト連動によるハッシュ付きファイル名出力を検討して修正してください。
   - `mise exec -- vp dev` またはビルド済み成果物に対する `mise exec -- pnpm run preview` を起動し、ヘッドレスブラウザで以下を確認してください。
   - Tailwind CSS v4 と daisyUI v5 適用後のレイアウトおよび Nord テーマ配色に崩れがないこと。
   - モバイル幅で `<button tabIndex={0}>` によるドロップダウンメニューのフォーカスおよび開閉が意図通り動作すること。
   - `@view-transition` によるページ遷移および OGP 画像の表示に問題がないこと。

4. ホスト環境と運用上の確認
   必要に応じてホスト側のグローバル CLI（`vp upgrade` および `mise up pnpm`）を最新化してください。なお、`pnpm-workspace.yaml` の `overrides` にある `vitest@*` は `vite-plus` 更新時に `vp toolchain vitest` の出力に合わせて追従させてください。

5. 最終検証と本プロンプトファイルの削除（必須）
   上記 1 から 4 の作業をすべて完了したら、以下を実行して警告およびエラーが 0 件であることを確認してください。
   - `mise exec -- vp check`
   - `mise exec -- vp test --run`
   - `CI=1 mise exec -- pnpm run build`
   すべての検証が通ったら、このプロンプトファイル `NEXT_SESSION_PROMPT.md` を必ず削除してください（`git rm NEXT_SESSION_PROMPT.md`）。削除後に作業内容をコミットし、必要に応じてプッシュおよびデプロイを行ってください。
```
