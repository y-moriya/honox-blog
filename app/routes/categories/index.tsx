import { getCategoriesWithCount } from "@/lib/posts";
import { createRoute } from "honox/factory";

export default createRoute((c) => {
  const categories = getCategoriesWithCount();

  return c.render(
    <main class="markdown">
      <h1 class="text-center">カテゴリ一覧</h1>
      <ul>
        {Object.entries(categories).map(([category, count]) => (
          <li key={category}>
            <a href={`/categories/${category}`}>
              {category} ({count})
            </a>
          </li>
        ))}
      </ul>
    </main>,
    { title: "カテゴリ一覧" },
  );
});
