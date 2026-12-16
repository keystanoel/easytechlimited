// Writes a real HTML file for every page so that direct links work on GitHub Pages,
// search engines see each page's content and title, and the site appears before JavaScript loads.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const site = "https://easytechlimited.com";

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const { render, pages, notFoundMeta } = await import(pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const page = (url, meta, canonical) => {
  const html = render(url);
  return template
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(meta.description)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(meta.title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(meta.description)}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${canonical}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${canonical}`)
    .replace("<!--app-html-->", html);
};

const noindex = (html) => html.replace('<link rel="canonical"', '<meta name="robots" content="noindex" />\n    <link rel="canonical"');

for (const { path: url, meta, hidden } of pages) {
  const canonical = site + url;
  const file = url === "/" ? path.join(dist, "index.html") : path.join(dist, url.slice(1), "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const html = page(url, meta, canonical);
  fs.writeFileSync(file, hidden ? noindex(html) : html);
  console.log("prerendered", url);
}

// GitHub Pages serves 404.html for any unknown address.
fs.writeFileSync(path.join(dist, "404.html"), noindex(page("/404", notFoundMeta, site + "/")));

const today = new Date().toISOString().slice(0, 10);
const urls = pages.filter((p) => !p.hidden).map((p) => `  <url><loc>${site}${p.path}</loc><lastmod>${today}</lastmod></url>`).join("\n");
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
console.log(`wrote ${pages.length} pages, 404.html and sitemap.xml`);
