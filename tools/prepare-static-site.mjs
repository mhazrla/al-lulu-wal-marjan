import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const outputDir = path.resolve(projectRoot, "dist");

if (path.dirname(outputDir) !== projectRoot || path.basename(outputDir) !== "dist") {
  throw new Error(`Unexpected static site output directory: ${outputDir}`);
}

fs.rmSync(outputDir, { recursive: true, force: true });
fs.mkdirSync(path.join(outputDir, "assets"), { recursive: true });
fs.mkdirSync(path.join(outputDir, "data"), { recursive: true });

for (const filename of ["index.html", "app.js", "styles.css"]) {
  fs.copyFileSync(path.join(projectRoot, filename), path.join(outputDir, filename));
}

for (const filename of ["content.js", "fawaid.js", "tauhid.js", "library.js"]) {
  fs.copyFileSync(path.join(projectRoot, "data", filename), path.join(outputDir, "data", filename));
}
fs.cpSync(path.join(projectRoot, "assets"), path.join(outputDir, "assets"), { recursive: true });
fs.writeFileSync(path.join(outputDir, ".nojekyll"), "", "utf8");

console.log(`Prepared static site in ${outputDir}`);
