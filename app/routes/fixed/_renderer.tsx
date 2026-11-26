import { SITE_CONFIG } from "@/constants/config";
import { format } from "date-fns";
import { jsxRenderer } from "hono/jsx-renderer";

export default jsxRenderer(({ children, Layout, title, description, noindex, frontmatter }) => {
  if (noindex) {
    return (
      <Layout title={title} description={description} noindex={noindex} frontmatter={frontmatter}>
        {children}
      </Layout>
    );
  }
  const formattedDate = frontmatter?.date
    ? format(new Date(frontmatter.date), SITE_CONFIG.dateFormat)
    : "";

  return (
    <Layout title={frontmatter?.title}>
      <article class="container mx-auto flex-1 px-4 sm:px-6 py-6">
        <header class="markdown mb-6">
          <h1 class="text-3xl font-bold text-center sm:text-left">{frontmatter?.title}</h1>
          {frontmatter?.description && <p class="text-gray-600 mt-2">{frontmatter.description}</p>}
          {formattedDate && <p class="text-sm text-gray-500 text-right mt-1">{formattedDate}</p>}
        </header>
        <div class="markdown">{children}</div>
      </article>
    </Layout>
  );
});
