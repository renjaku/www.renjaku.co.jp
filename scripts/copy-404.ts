import fs from "node:fs/promises";
import path from "node:path";

export async function copy404(
  root: string,
  buildDirectory: string
) {
  const outDir = path.resolve(root, buildDirectory, "client");

  const notFoundDir = path.join(outDir, "404");
  const notFoundIndex = path.join(notFoundDir, "index.html");
  const notFoundHtml = path.join(outDir, "404.html");

  await fs.rename(notFoundIndex, notFoundHtml);
  await fs.rmdir(notFoundDir);

  console.log(`Moved ${notFoundIndex} -> ${notFoundHtml}`);
}
