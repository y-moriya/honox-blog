import type { Manifest, ManifestChunk } from "vite-plus";

export const CLIENT_ENTRY_PATHS = {
  script: "app/client.ts",
  style: "app/global.css",
} as const;

export type ClientEntryKey = (typeof CLIENT_ENTRY_PATHS)[keyof typeof CLIENT_ENTRY_PATHS];

const CLIENT_ASSET_PATTERNS: Readonly<Record<ClientEntryKey, RegExp>> = {
  [CLIENT_ENTRY_PATHS.script]: /^assets\/client-[A-Za-z0-9_-]{6,}\.js$/,
  [CLIENT_ENTRY_PATHS.style]: /^assets\/global-[A-Za-z0-9_-]{6,}\.css$/,
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseEntryChunk(
  manifestRecord: Record<string, unknown>,
  entryKey: ClientEntryKey,
): ManifestChunk {
  const rawEntry = manifestRecord[entryKey];
  if (!isRecord(rawEntry) || typeof rawEntry.file !== "string") {
    throw new Error(`Client manifest is missing a valid "${entryKey}" entry.`);
  }
  const pattern = CLIENT_ASSET_PATTERNS[entryKey];
  if (!pattern.test(rawEntry.file)) {
    throw new Error(
      `Client manifest entry "${entryKey}" must emit a hashed file under assets/, got "${rawEntry.file}".`,
    );
  }
  return {
    file: rawEntry.file,
    src: typeof rawEntry.src === "string" ? rawEntry.src : entryKey,
    isEntry: typeof rawEntry.isEntry === "boolean" ? rawEntry.isEntry : true,
  };
}

export function parseClientManifest(globModules: Readonly<Record<string, unknown>>): Manifest {
  const rawModule = globModules["/dist/.vite/manifest.json"] ?? Object.values(globModules)[0];
  if (!isRecord(rawModule) || !isRecord(rawModule.default)) {
    throw new Error(
      "Missing /dist/.vite/manifest.json. Run client build (`vp build --mode client`) before SSG.",
    );
  }
  const manifestRecord = rawModule.default;
  return {
    [CLIENT_ENTRY_PATHS.script]: parseEntryChunk(manifestRecord, CLIENT_ENTRY_PATHS.script),
    [CLIENT_ENTRY_PATHS.style]: parseEntryChunk(manifestRecord, CLIENT_ENTRY_PATHS.style),
  };
}
