import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { LanguageContext } from "./context/useLanguage";
import { translations } from "./i18n/translations";
import type { Language } from "./i18n/translations";
import { marketing } from "./i18n/marketing";
import { leadership } from "./i18n/leadership";
import { expertise, resourceSlugs, serviceSlugs } from "./i18n/expertise";
import { PORTFOLIO_PROJECTS } from "./data/portfolio";

const languages: Language[] = ["en", "fr", "de"];
const site = "https://www.leanovex.com";
const org = { "@type": "Organization", "@id": `${site}/#organization`, name: "LEANOVEX Consulting", url: site, logo: `${site}/leanovex-symbol.png`, founder: { "@id": `${site}/#antoine-guilbaud` }, areaServed: "Asia" };
const person = { "@type": "Person", "@id": `${site}/#antoine-guilbaud`, name: "Antoine Guilbaud", url: `${site}/en/about`, image: `${site}/about/antoine-guilbaud.jpg`, jobTitle: "Founder & Consultant", sameAs: ["https://www.linkedin.com/in/guilbaudantoine/"], worksFor: { "@id": org["@id"] } };

export function pages() {
  const result: { path: string; title: string; description: string; language: Language; indexable: boolean; schema: object[]; markup: string }[] = [];
  for (const language of languages) {
    const t = translations[language];
    const m = marketing[language];
    const e = expertise[language];
    const base = `/${language}`;
    const add = (suffix: string, title: string, description: string, indexable = true, extra: object[] = []) => {
      const path = `${base}${suffix}`;
      result.push({
        path, title, description, language, indexable,
        schema: [org, person, ...extra],
        markup: renderToString(
          <StaticRouter location={path}>
            <LanguageContext.Provider value={{ language, t, setLanguage: () => undefined }}>
              <App />
            </LanguageContext.Provider>
          </StaticRouter>
        ),
      });
    };
    add("", t.home.metaTitle, m.heroSubtitle);
    add("/about", `${t.about.name} | ${t.about.role}`, t.about.metaDescription);
    add("/contact", m.discuss, m.contactSubtitle);
    add("/leadership", leadership[language].title, leadership[language].meta);
    add("/audit-guide", t.auditGuide.metaTitle, t.auditGuide.metaDescription);
    for (const [i, slug] of serviceSlugs.entries()) {
      const service = m.services[i];
      const detail = e.services[i];
      add(`/services/${slug}`, service.title, detail.description, true, [{
        "@type": "Service", name: service.title, description: detail.description,
        url: `${site}${base}/services/${slug}`, provider: { "@id": org["@id"] }, areaServed: "Asia",
      }]);
    }
    add("/resources", e.resourcesTitle, e.resourcesSubtitle);
    for (const [i, slug] of resourceSlugs.entries()) {
      const article = e.resources[i];
      add(`/resources/${slug}`, article.title, article.summary, true, [{
        "@type": "Article", headline: article.title, description: article.summary,
        author: { "@id": person["@id"] }, publisher: { "@id": org["@id"] },
        inLanguage: language, mainEntityOfPage: `${site}${base}/resources/${slug}`,
      }]);
    }
    for (const project of PORTFOLIO_PROJECTS) {
      const title = `${project.name} | ${m.projectsTitle}`;
      const complete = Boolean(project.summary?.[language] && (project.challenge?.[language] || project.description?.[language]));
      add(`/portfolio/${project.slug}`, title, project.summary?.[language] ?? `${project.name} | ${m.projectsSubtitle}`, complete);
    }
  }
  return result;
}
