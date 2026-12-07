// GitHub Pages demo only: run after `next build` with output: "export".
//
// Next.js 16.5's static export writes client-navigation data in nested folders
// (about/__next.about/__PAGE__.txt), but the browser requests flattened names
// (about/__next.about.__PAGE__.txt). Without those, clicking a link shows a blank
// page on a static host. This copies each nested file to its flattened name.
// Remove once Next.js writes matching names.
import { readdir, copyFile, stat } from "node:fs/promises";
import { join, relative, sep } from "node:path";

const root = process.argv[2] ?? "out";
let copied = 0;

async function filesUnder(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await filesUnder(p)));
    else out.push(p);
  }
  return out;
}

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const p = join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      for (const file of await filesUnder(p)) {
        const flat = join(dir, `${entry.name}.${relative(p, file).split(sep).join(".")}`);
        const exists = await stat(flat).then(() => true, () => false);
        if (!exists) {
          await copyFile(file, flat);
          copied++;
        }
      }
    } else {
      await walk(p);
    }
  }
}

await walk(root);
console.log(`flatten-export-segments: wrote ${copied} navigation files in ${root}`);
