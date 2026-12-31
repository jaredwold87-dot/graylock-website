// Writes finished HTML for every page in the sitemap, so crawlers that do not
// run JavaScript still get each page's text, title and links.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

process.env.NODE_ENV = "production";
const root = resolve(import.meta.dirname, "..");
const out = join(root, "dist/public");
const serverDir = join(root, "dist/server");
const { render } = await import(pathToFileURL(join(serverDir, "entry-server.js")).href);

const template = await readFile(join(out, "index.html"), "utf8");
// Served for addresses that are not prerendered (redirects, admin, not found).
await writeFile(join(out, "spa.html"), template);

const bare = template
  .replace(/\s*<title>[\s\S]*?<\/title>/, "")
  .replace(/\s*<meta\s+(?:name|property)="(?:description|og:|twitter:)[^>]*>/g, "");

const sitemap = await readFile(join(root, "public/sitemap.xml"), "utf8");
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);

// React puts page metadata at the very start of the rendered markup.
const leadingTag = /^(?:<title>[\s\S]*?<\/title>|<meta [^>]*>|<link [^>]*>)/;

for (const path of paths) {
  let body = await render(path);
  const head = [];
  for (let m; (m = body.match(leadingTag)); body = body.slice(m[0].length)) {
    head.push(m[0].replace(/^<(\w+)/, "<$1 data-prerender"));
  }
  if (!head.some((t) => t.startsWith("<title")) || !body.includes("<h1")) {
    throw new Error(`Prerender of ${path} is missing its title or heading`);
  }
  const html = bare
    .replace("</head>", () => `${head.join("\n")}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  const file = join(out, path === "/" ? "index.html" : `${path.slice(1)}.html`);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

await rm(serverDir, { recursive: true, force: true });
console.log(`Prerendered ${paths.length} pages.`);
