import path from "node:path";
import ssg from "@hono/vite-ssg";
import tailwindcss from "@tailwindcss/vite";
import honox from "honox/vite";
import { defineConfig, lazyPlugins } from "vite-plus";
import remarkFrontmatter from "remark-frontmatter";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import mdx from "@mdx-js/rollup";
import remarkGfm from "remark-gfm";
import { CLIENT_ENTRY_PATHS } from "./app/lib/client-manifest";

export default defineConfig(({ mode }) => {
  const common = {
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./app"),
      },
    },
  };

  const toolchain = {
    fmt: {
      ignorePatterns: [
        "dist/**",
        ".cloudflare/**",
        "app/global.css",
        "app/routes/posts/**",
        "public/**",
        "*.md",
        "*.json",
      ],
    },
    lint: {
      ignorePatterns: ["dist/**", ".cloudflare/**"],
      jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
      rules: { "vite-plus/prefer-vite-plus-imports": "error" as const },
      options: { typeAware: true, typeCheck: true },
    },
  };

  if (mode === "client") {
    return {
      ...toolchain,
      ...common,
      oxc: {
        jsx: {
          runtime: "automatic",
          importSource: "hono/jsx/dom",
        },
      },
      plugins: lazyPlugins(() => [tailwindcss()]),
      build: {
        manifest: true,
        rolldownOptions: {
          input: [`./${CLIENT_ENTRY_PATHS.script}`, `./${CLIENT_ENTRY_PATHS.style}`],
        },
      },
    };
  }

  const entry = "./app/server.ts";

  return {
    ...toolchain,
    ...common,
    ssr: {
      external: ["satori", "@resvg/resvg-js"],
    },
    test: {
      server: {
        deps: {
          external: ["satori", "@resvg/resvg-js", "@shuding/opentype.js"],
        },
      },
    },
    plugins: lazyPlugins(() => [
      tailwindcss(),
      honox(),
      ssg({
        entry,
      }),
      mdx({
        jsxImportSource: "hono/jsx",
        remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter, remarkGfm],
      }),
    ]),
    build: {
      emptyOutDir: false,
      copyPublicDir: false,
      rolldownOptions: {
        checks: {
          bundlerTimings: false,
        },
      },
    },
  };
});
