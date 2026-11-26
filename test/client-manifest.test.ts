import { describe, expect, it } from "vite-plus/test";
import { CLIENT_ENTRY_PATHS, parseClientManifest } from "@/lib/client-manifest";

describe("parseClientManifest", () => {
  it("accepts hashed assets/ entries for client script and global stylesheet", () => {
    const manifest = parseClientManifest({
      "/dist/.vite/manifest.json": {
        default: {
          "app/client.ts": {
            file: "assets/client-Ab12Cd34.js",
            src: "app/client.ts",
            isEntry: true,
          },
          "app/global.css": {
            file: "assets/global-Ef56Gh78.css",
            src: "app/global.css",
            isEntry: true,
          },
        },
      },
    });

    expect(manifest[CLIENT_ENTRY_PATHS.script]?.file).toBe("assets/client-Ab12Cd34.js");
    expect(manifest[CLIENT_ENTRY_PATHS.style]?.file).toBe("assets/global-Ef56Gh78.css");
  });

  it("throws when the manifest module is missing", () => {
    expect(() => parseClientManifest({})).toThrow("Missing /dist/.vite/manifest.json");
  });

  it("throws when an entry points to an unhashed or /static/ filename", () => {
    expect(() =>
      parseClientManifest({
        "/dist/.vite/manifest.json": {
          default: {
            "app/client.ts": { file: "static/client.js", isEntry: true },
            "app/global.css": { file: "static/assets/global.css", isEntry: true },
          },
        },
      }),
    ).toThrow("must emit a hashed file under assets/");
  });

  it("throws when a required client entry is absent", () => {
    expect(() =>
      parseClientManifest({
        "/dist/.vite/manifest.json": {
          default: {
            "app/client.ts": { file: "assets/client-Ab12Cd34.js", isEntry: true },
          },
        },
      }),
    ).toThrow('missing a valid "app/global.css" entry');
  });
});
