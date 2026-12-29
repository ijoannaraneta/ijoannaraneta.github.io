// GitHub Pages serves files, so every page of the site needs its own index.html.
// This copies the built page into a folder for each route, plus 404.html.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";

const data = readFileSync("src/data.ts", "utf8");
const slugs = [...data.matchAll(/slug: "([^"]+)"/g)].map((match) => match[1]);
const routes = ["about", "cv", "contact", ...slugs.map((slug) => `work/${slug}`)];

for (const route of routes) {
  mkdirSync(`dist/${route}`, { recursive: true });
  copyFileSync("dist/index.html", `dist/${route}/index.html`);
}
copyFileSync("dist/index.html", "dist/404.html");
console.log(`Copied index.html to ${routes.length} routes and 404.html`);
