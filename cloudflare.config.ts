import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "gunjobiyori",
    compatibilityDate: "2024-12-30",
    assets: { notFoundHandling: "404-page" },
  },
});
