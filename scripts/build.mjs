import { access, readFile } from "node:fs/promises";
import { constants } from "node:fs";

const requiredFiles = [
  "public/index.html",
  "public/styles.css",
  "public/app.js",
  "public/favicon.svg"
];

await Promise.all(requiredFiles.map((file) => access(file, constants.R_OK)));

const html = await readFile("public/index.html", "utf8");
if (!html.includes('src="/app.js"') || !html.includes('href="/styles.css"')) {
  throw new Error("index.html must reference the production assets from the site root.");
}

console.log("Connect Four static site is ready in public/.");
