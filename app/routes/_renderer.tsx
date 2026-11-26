import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SITE_CONFIG } from "@/constants/config";
import { CLIENT_ENTRY_PATHS, parseClientManifest } from "@/lib/client-manifest";
import { html } from "hono/html";
import { jsxRenderer, useRequestContext } from "hono/jsx-renderer";
import { Link, Script } from "honox/server";

const prodManifest = import.meta.env.PROD
  ? parseClientManifest(import.meta.glob("/dist/.vite/manifest.json", { eager: true }))
  : undefined;

export default jsxRenderer(({ children, title, description, noindex, frontmatter }) => {
  const pageTitle = title ? `${title} - ${SITE_CONFIG.title}` : SITE_CONFIG.title;
  const pageDescription = description ?? frontmatter?.description ?? SITE_CONFIG.description;
  const c = useRequestContext();
  const pagePath = c.req.path;
  const pageName = pagePath.split("/").pop();
  const isPostPage = Boolean(frontmatter) && pagePath.startsWith("/posts/");
  const image = isPostPage
    ? `${SITE_CONFIG.baseUrl}/og/${pageName}.png`
    : `${SITE_CONFIG.baseUrl}${SITE_CONFIG.defaultOgImage}`;

  return (
    <html lang="ja" data-theme="nord">
      <head>
        <meta httpEquiv="content-language" content="ja" />
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content={pageDescription} />
        {noindex && <meta name="robots" content="noindex, nofollow" />}
        <Script src={`/${CLIENT_ENTRY_PATHS.script}`} async manifest={prodManifest} />
        <Link href={`/${CLIENT_ENTRY_PATHS.style}`} rel="stylesheet" manifest={prodManifest} />
        {import.meta.env.PROD && (
          <>
            {!noindex && <meta property="og:url" content={`${SITE_CONFIG.baseUrl}${pagePath}`} />}
            <meta property="og:image" content={image} />
            <meta property="twitter:image" content={image} />
            <GoogleAnalytics />
          </>
        )}
        <meta property="og:type" content="article" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:site_name" content={SITE_CONFIG.title} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@euro_s" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <title>{pageTitle}</title>
      </head>
      <body>
        <main class="max-w-4xl mx-auto flex flex-col min-h-screen">
          <Header />
          <div class="flex-1">{children}</div>
          <Footer />
        </main>
      </body>
    </html>
  );
});

const GoogleAnalytics = () => {
  return (
    <>
      <script async src="https://www.googletagmanager.com/gtag/js?id=G-N4XDQGX0C4" />
      {html`
        <script>
          window.dataLayer = window.dataLayer || [];
          function gtag() {
            dataLayer.push(arguments);
          }
          gtag("js", new Date());

          gtag("config", "G-N4XDQGX0C4");
        </script>
      `}
    </>
  );
};
