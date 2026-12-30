import { defineConfig, triggers } from "cf/config";

export default defineConfig({
  worker: {
    name: "gunjobiyori",
    compatibilityDate: "2024-12-30",
    triggers: [triggers.fetch({ pattern: "gunjobiyori.com/*", zone: "gunjobiyori.com" })],
    assets: { notFoundHandling: "404-page" },
  },
});
