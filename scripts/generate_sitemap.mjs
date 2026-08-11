import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const languages = ["en", "fr", "de"];
const pages = [
  { path: "", priority: "1.0" },
  { path: "/about", priority: "0.7" },
  { path: "/audit-guide", priority: "0.8" },
  { path: "/contact", priority: "0.8" },
  { path: "/portfolio/pur", priority: "0.5" },
  { path: "/portfolio/ba-sh", priority: "0.5" },
  { path: "/portfolio/cobra-advanced-composites", priority: "0.5" },
  { path: "/portfolio/driessen", priority: "0.5" },
  { path: "/portfolio/ista", priority: "0.5" },
  { path: "/portfolio/datamars", priority: "0.5" },
  { path: "/portfolio/b-braun", priority: "0.5" },
  { path: "/portfolio/renault-nissan", priority: "0.5" },
];

const baseUrl = "https://www.leanovex.com";
const entries = pages.flatMap(({ path, priority }) =>
  languages.map((language) => {
    const alternates = languages
      .map(
        (alternate) =>
          `    <xhtml:link rel="alternate" hreflang="${alternate}" href="${baseUrl}/${alternate}${path}"/>`,
      )
      .join("\n");

    return `  <url>
    <loc>${baseUrl}/${language}${path}</loc>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}/en${path}"/>
    <priority>${priority}</priority>
  </url>`;
  }),
);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`;

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
writeFileSync(resolve(scriptDirectory, "../client/public/sitemap.xml"), sitemap);
