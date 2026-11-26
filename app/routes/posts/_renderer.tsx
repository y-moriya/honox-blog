import { Category } from "@/components/category";
import { Gravatar } from "@/components/gravatar";
import { SITE_CONFIG } from "@/constants/config";
import { format } from "date-fns";
import { jsxRenderer, useRequestContext } from "hono/jsx-renderer";
import { getViewTransitionStyles } from "@/lib/utils";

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
  const c = useRequestContext();
  const pagePath = c.req.path;
  const pageName = pagePath.split("/").pop();
  const vtStyles = getViewTransitionStyles(pageName);

  return (
    <Layout title={frontmatter?.title} frontmatter={frontmatter}>
      <article class="container mx-auto flex-1 px-4 sm:px-6 py-6">
        <header class="markdown mb-6">
          <h1 class="text-3xl font-bold text-center sm:text-left" style={vtStyles.title}>
            {frontmatter?.title}
          </h1>
          <div class="py-2">
            <Category
              viewTransitionStyleCategory={vtStyles.category}
              categories={frontmatter?.categories ?? []}
            />
          </div>
          {frontmatter?.description && (
            <p class="text-gray-600 mt-2" style={vtStyles.description}>
              {frontmatter.description}
            </p>
          )}
          {formattedDate && (
            <p class="text-sm text-gray-500 text-right mt-1" style={vtStyles.date}>
              {formattedDate}
            </p>
          )}
        </header>
        <div class="markdown">{children}</div>
      </article>
      <Gravatar />
    </Layout>
  );
});
