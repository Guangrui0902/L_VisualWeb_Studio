/**
 * Tell Bing / Yandex / Seznam (IndexNow) that every page changed.
 * Bing's index feeds ChatGPT search and Copilot, so run this after each deploy:
 *   npm run indexnow
 * The key file public/<KEY>.txt must be live on the site first.
 */
import { readFile } from "node:fs/promises";

const KEY = "6756ab0f8e6bce7563a857f0fb7241c2";
const HOST = "www.lvisualweb.com";

const sitemap = await readFile(new URL("../dist/sitemap.xml", import.meta.url), "utf8");
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} — submitted ${urlList.length} URLs`);
if (!res.ok && res.status !== 202) process.exitCode = 1;
