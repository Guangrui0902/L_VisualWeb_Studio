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

const decode = (s) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&amp;/g, "&");
const strip = (s) => decode(s.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

/** Drop every element marked data-md-skip (decorative mockups), with balanced nesting. */
function dropSkipped(html) {
  let out = html;
  for (;;) {
    const start = out.search(/<(\w+)\b[^>]*\sdata-md-skip\b/);
    if (start < 0) return out;
    const tag = /^<(\w+)/.exec(out.slice(start))[1];
    const re = new RegExp(`<${tag}\\b|</${tag}>`, "g");
    re.lastIndex = start + 1;
    let depth = 1;
    let m;
    while (depth > 0 && (m = re.exec(out))) depth += m[0].startsWith("</") ? -1 : 1;
    out = out.slice(0, start) + (m ? out.slice(m.index + m[0].length) : "");
  }
}

/** Clean-text copy of a rendered page for AI agents: /pricing → /pricing.md (same content, no chrome). */
function toMarkdown(body, head, url) {
  let s = dropSkipped(body)
    .replace(/<(header|footer|script|style|svg|iframe|noscript)\b[\s\S]*?<\/\1>/g, "")
    .replace(/<span\b[^>]*line-through[^>]*>([^<]*)<\/span>/g, " ~~$1~~ ")
    .replace(/<span\b[^>]*class="[^"]*\bblock\b[^"]*"[^>]*>/g, " ")
    .replace(/<span\b[^>]*>(\d{1,2})<\/span>/g, "$1 ")
    // Inline wrappers (e.g. the CJK no-orphan span) must not become spaces.
    .replace(/<\/?(span|strong|em|b|i|small|mark)\b[^>]*>/g, "")
    .replace(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (_, href, inner) => {
      const text = strip(inner);
      if (!text) return "";
      const abs = href.startsWith("/") ? `${SITE_URL}${href}` : href;
      return /^(https?:|mailto:|tel:)/.test(abs) ? ` [${text}](${abs}) ` : ` ${text} `;
    })
    .replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/g, (_, n, inner) => `\n\n${"#".repeat(Number(n))} ${strip(inner)}\n\n`)
    .replace(/<button\b[^>]*>([\s\S]*?)<\/button>/g, (_, inner) => {
      const text = strip(inner);
      return text ? `\n\n**${text}**\n` : "";
    })
    .replace(/<li\b[^>]*>([\s\S]*?)<\/li>/g, (_, inner) =>
      /\n#{1,6} /.test(inner) ? `\n${inner.replace(/<\/?(p|div)\b[^>]*>/g, "\n")}\n` : `\n- ${strip(inner)}`,
    )
    .replace(/<dt\b[^>]*>([\s\S]*?)<\/dt>\s*<dd\b[^>]*>([\s\S]*?)<\/dd>/g, (_, a, b) => `\n- **${strip(a)}**: ${strip(b)}`)
    .replace(/<\/(td|th)>/g, " | ")
    .replace(/<br\s*\/?>|<\/(p|div|section|tr|ul|ol|dl)>/g, "\n");
  s = decode(s.replace(/<[^>]+>/g, " "))
    .split("\n")
    .map((l) => l.replace(/[ \t]+/g, " ").replace(/\s+([,.;:!?，。])/g, "$1").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return `---\ntitle: ${head.title}\nurl: ${url}\nlanguage: ${head.lang === "zh" ? "zh-Hans" : "en-AU"}\n---\n\n${s}\n`;
}

let count = 0;
for (const route of allRoutes()) {
  const head = headFor(route);
  const body = render(route);
  const mdFile = route === "/" ? join(dist, "index.md") : join(dist, `${route.slice(1)}.md`);
  await mkdir(dirname(mdFile), { recursive: true });
  await writeFile(mdFile, toMarkdown(body, head, `${SITE_URL}${route === "/" ? "/" : route}`));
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
# Summary for LLMs: ${SITE_URL}/llms.txt · any page as Markdown: add .md (e.g. /pricing.md)

User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /
Disallow: /api/

${aiBots.map((b) => `User-agent: ${b}`).join("\n")}
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /
Disallow: /api/

Sitemap: ${SITE_URL}/sitemap.xml
`,
);

await writeFile(join(dist, "llms.txt"), llmsTxt());
await writeFile(join(dist, "llms-full.txt"), llmsFullTxt());

await rm(join(root, "dist-server"), { recursive: true, force: true });
console.log(`prerendered ${count} routes (+ .md copies), sitemap.xml, robots.txt, llms.txt, llms-full.txt`);
