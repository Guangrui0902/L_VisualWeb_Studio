/**
 * Build-time static rendering. Runs after `vite build` (client) and
 * `vite build --ssr` (server bundle in dist-server/).
 *
 * Writes dist/<route>/index.html with real content + per-route <head>, so AI
 * crawlers that don't execute JavaScript (GPTBot, ClaudeBot, PerplexityBot…)
 * see the same page people do. Also emits sitemap.xml, robots.txt, llms.txt.
 */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const server = join(root, "dist-server", "entry-server.js");

const { render, headFor, allRoutes, indexablePaths, llmsTxt, llmsFullTxt, SITE_URL } = await import(pathToFileURL(server).href);

const template = await readFile(join(dist, "index.html"), "utf8");
// Unknown URLs fall back to an empty shell (see vercel.json) instead of a mismatched prerender.
await writeFile(join(dist, "spa.html"), template);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

let count = 0;
for (const route of allRoutes()) {
  const head = headFor(route);
  const body = render(route);
  const html = template
    .replace(/<html lang="[^"]*">/, `<html lang="${head.lang === "zh" ? "zh-CN" : "en-AU"}">`)
    .replace(/\s*<meta\s+name="description"[\s\S]*?\/>/, "")
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(head.title)}</title>\n    ${head.html}`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  const file = route === "/" ? join(dist, "index.html") : join(dist, route.slice(1), "index.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  count++;
}

const today = new Date().toISOString().slice(0, 10);
const zhOf = (p) => (p === "/" ? "/zh" : `/zh${p}`);
const loc = (p) => `${SITE_URL}${p}`;
const priority = (p) => (p === "/" ? "1.0" : p === "/pricing" || p === "/services" ? "0.9" : p.startsWith("/services/") ? "0.8" : "0.7");
const urls = indexablePaths().flatMap((p) =>
  [p, zhOf(p)].map(
    (u) => `  <url>
    <loc>${loc(u)}</loc>
    <lastmod>${today}</lastmod>
    <priority>${priority(p)}</priority>
    <xhtml:link rel="alternate" hreflang="en-AU" href="${loc(p)}"/>
    <xhtml:link rel="alternate" hreflang="zh-Hans" href="${loc(zhOf(p))}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${loc(p)}"/>
  </url>`,
  ),
);
await writeFile(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`,
);

const aiBots = [
  // Search / answer engines that cite and link sources
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "DuckAssistBot",
  // Model training — allowed on purpose: being in the model is part of being recommended
  "GPTBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
  "Meta-ExternalAgent",
  "Amazonbot",
  "CCBot",
];
await writeFile(
  join(dist, "robots.txt"),
  `# ${SITE_URL}
# Search engines and AI assistants are welcome to read and cite this site.
# Summary for LLMs: ${SITE_URL}/llms.txt

User-agent: *
Allow: /
Disallow: /api/

${aiBots.map((b) => `User-agent: ${b}`).join("\n")}
Allow: /
Disallow: /api/

Sitemap: ${SITE_URL}/sitemap.xml
`,
);

await writeFile(join(dist, "llms.txt"), llmsTxt());
await writeFile(join(dist, "llms-full.txt"), llmsFullTxt());

await rm(join(root, "dist-server"), { recursive: true, force: true });
console.log(`prerendered ${count} routes + sitemap.xml, robots.txt, llms.txt, llms-full.txt`);
