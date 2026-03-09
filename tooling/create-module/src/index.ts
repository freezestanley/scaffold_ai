import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

function renderTemplate(template: string, variables: Record<string, string>) {
  return template.replaceAll(/\{\{(\w+)\}\}/g, (_, key: string) => variables[key] ?? "");
}

async function main() {
  const args = process.argv.slice(2).filter((arg) => arg !== "--");
  const [kind, name, outputDirArg] = args;

  if (!kind || !name) {
    throw new Error("Usage: pnpm --filter @tooling/create-module create <remote-app|local-plugin> <name> [outputDir]");
  }

  if (kind !== "remote-app" && kind !== "local-plugin") {
    throw new Error(`Unsupported template kind: ${kind}`);
  }

  const templateKind: "remote-app" | "local-plugin" = kind;

  const scriptDir = path.dirname(fileURLToPath(import.meta.url));
  const templateDir = path.resolve(scriptDir, "../templates", templateKind);
  const outputDir = path.resolve(process.cwd(), outputDirArg ?? name);
  const variables = { name };

  await mkdir(outputDir, { recursive: true });

  if (templateKind === "remote-app") {
    const template = await readFile(path.join(templateDir, "package.json.hbs"), "utf8");
    await writeFile(path.join(outputDir, "package.json"), renderTemplate(template, variables));
  } else {
    const template = await readFile(path.join(templateDir, "manifest.ts.hbs"), "utf8");
    await writeFile(path.join(outputDir, "manifest.ts"), renderTemplate(template, variables));
  }

  process.stdout.write(`Created ${templateKind} template at ${outputDir}\n`);
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`${message}\n`);
  process.exit(1);
});
