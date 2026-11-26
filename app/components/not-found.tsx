import type { PageHead } from "@/global";

export const NOT_FOUND_HEAD = {
  title: "404 Not Found",
  description: "お探しのページは見つかりませんでした",
  noindex: true,
} satisfies PageHead;

export function NotFound() {
  return (
    <div class="flex flex-col items-center justify-center py-24 px-4">
      <h2 class="text-6xl font-extrabold text-gray-400 mb-4">404</h2>
      <p class="text-xl font-semibold text-gray-600 mb-2">ページが見つかりません</p>
      <p class="text-gray-500 mb-8">お探しのページは存在しないか、移動した可能性があります。</p>
      <a href="/" class="btn btn-primary">
        トップページへ戻る
      </a>
    </div>
  );
}
