// Runs after `vite build`. Writes the page's text into dist/index.html, so that
// crawlers and AI tools that don't run JavaScript can read it. In the browser,
// React replaces this markup with the live app as soon as it loads.
import { readFileSync, rmSync, writeFileSync } from "node:fs";

const { render } = await import("./dist-ssr/prerender.js");
const page = "dist/index.html";
const empty = '<div id="root"></div>';
const html = readFileSync(page, "utf8");
if (!html.includes(empty)) throw new Error(`${page} has no ${empty} to fill`);

writeFileSync(page, html.replace(empty, () => `<div id="root">${render()}</div>`));
rmSync("dist-ssr", { recursive: true, force: true });
