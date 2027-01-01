import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { pages } from "../.prerender/prerender.js";

const dest = resolve("dist");
const origin = "https://www.leanovex.com";
const preview = process.env.VERCEL_ENV !== "production";
const template = readFileSync(resolve(dest, "index.html"), "utf8");
const escape = (value) => String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
const suffixOf = (path) => path.replace(/^\/(en|fr|de)/, "");
const langs = ["en", "fr", "de"];
const metadata = (page) => {
  const suffix = suffixOf(page.path);
  const links = langs.map(lang => `<link rel="alternate" hreflang="${lang}" href="${origin}/${lang}${suffix}">`).join("\n");
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": page.schema }).replaceAll("<", "\\u003c");
  return `<title>${escape(page.title)} | LEANOVEX Consulting</title>\n<meta name="description" content="${escape(page.description)}">\n<meta name="robots" content="${preview || !page.indexable ? "noindex, nofollow" : "index, follow"}">\n<link rel="canonical" href="${origin}${page.path}">\n${links}\n<link rel="alternate" hreflang="x-default" href="${origin}/en${suffix}">\n<script type="application/ld+json">${json}</script>`;
};
const pageHtml = (page) => template.replace(/<html lang="en">/, `<html lang="${page.language}">`)
  .replace(/<title>.*?<\/title>/s, "")
  .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?\s*>/s, "")
  .replace(/<script type="application\/ld\+json">.*?<\/script>/s, "")
  .replace("</head>", `${metadata(page)}\n</head>`)
  .replace('<div id="root"></div>', `<div id="root">${page.markup}</div>`);
const all = pages();
for (const page of all) {
  const path = resolve(dest, page.path.slice(1), "index.html");
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, pageHtml(page));
}
// SPA fallback serves private routes, unknown URLs and root redirects: never index it.
writeFileSync(resolve(dest, "index.html"), template.replace("</head>", '<meta name="robots" content="noindex, nofollow">\n</head>'));
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${all.filter(p=>p.indexable).map(p=>`  <url><loc>${origin}${p.path}</loc>${[...langs,"x-default"].map(lang=>`<xhtml:link rel="alternate" hreflang="${lang}" href="${origin}/${lang==="x-default"?"en":lang}${suffixOf(p.path)}"/>`).join("")}</url>`).join("\n")}\n</urlset>\n`;
writeFileSync(resolve(dest,"sitemap.xml"),sitemap);
const publicRobots = ["*", "Googlebot", "Bingbot", "OAI-SearchBot", "Claude-SearchBot", "Claude-User"].map(bot => `User-agent: ${bot}\nAllow: /\nDisallow: /login\nDisallow: /register\nDisallow: /dashboard\nDisallow: /api/\n`).join("\n");
writeFileSync(resolve(dest,"robots.txt"), preview ? "User-agent: *\nDisallow: /\n" : publicRobots + "\nSitemap: " + origin + "/sitemap.xml\n");
console.log(`Prerendered ${all.length} localized public pages (${all.filter(p=>p.indexable).length} indexable in production; preview: ${preview}).`);
