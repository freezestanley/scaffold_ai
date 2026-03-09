import { readdir } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

import { validateManifest } from "./index";

async function collectManifestFiles(dir: string, files: string[] = []) {
  const entries = await readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name === "dist" || entry.name.startsWith(".")) {
        continue;
      }

      await collectManifestFiles(fullPath, files);
      continue;
    }

    if (entry.name === "manifest.ts") {
      files.push(fullPath);
    }
  }

  return files;
}

async function main() {
  const root = process.cwd();
  const manifestFiles = await collectManifestFiles(path.join(root, "apps"));

  if (manifestFiles.length === 0) {
    throw new Error("No manifest.ts files found under apps/");
  }

  for (const file of manifestFiles) {
    const module = await import(pathToFileURL(file).href);
    const manifest = module.manifest;

    if (!manifest) {
      throw new Error(`Missing named export "manifest" in ${file}`);
    }

    validateManifest(manifest);
    process.stdout.write(`Validated ${path.relative(root, file)}\n`);
  }
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`${message}\n`);
  process.exit(1);
});
