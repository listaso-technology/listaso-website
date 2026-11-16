import { readdir, readFile, access } from "node:fs/promises";
import { dirname, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const docs = resolve(root, "docs");

async function markdownFiles(directory) {
  const files = await Promise.all((await readdir(directory, { withFileTypes: true })).map(async (entry) => {
    const path = resolve(directory, entry.name);
    return entry.isDirectory() ? markdownFiles(path) : entry.name.endsWith(".md") ? [path] : [];
  }));
  return files.flat();
}

const files = [...await markdownFiles(docs), ...["README.md", "AGENTS.md", "CLAUDE.md"].map((name) => resolve(root, name))];
const failures = [];
let checked = 0;
for (const file of files) {
  const text = await readFile(file, "utf8");
  // Check local Markdown destinations and explicit repository-root document paths.
  // Historical references to external legacy sources are not local doc links.
  const destinations = [
    ...Array.from(text.matchAll(/\]\(([^\s)]+)\)/g), (match) => ({ value: match[1], base: dirname(file) })),
    ...Array.from(text.matchAll(/`(docs\/[^`\n]+\.md)(?:#[^`\n]*)?`/g), (match) => ({ value: match[1], base: root })),
  ];
  for (const { value, base } of destinations) {
    if (/^(?:[a-z][a-z0-9+.-]*:|#|\/)/i.test(value)) continue;
    const path = value.split(/[?#]/)[0];
    if (!path) continue;
    checked += 1;
    try {
      await access(resolve(base, decodeURIComponent(path)));
    } catch {
      failures.push(`${relative(root, file)}: ${value}`);
    }
  }
}
const index = await readFile(resolve(docs, "README.md"), "utf8");
for (const file of await markdownFiles(docs)) {
  if (file === resolve(docs, "README.md")) continue;
  const path = relative(docs, file).split("\\").join("/");
  if (!index.includes(`](${path})`)) failures.push(`docs/README.md: falta indexar ${path}`);
}
if (failures.length) {
  console.error([...new Set(failures)].join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Documentación verificada: ${files.length} archivos, ${checked} referencias y cobertura completa del índice.`);
}
