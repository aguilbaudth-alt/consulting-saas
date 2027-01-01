import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://www.leanovex.com";
const DEFAULT_TITLE = "LEANOVEX Consulting";
const DEFAULT_DESCRIPTION =
  "Independent industrial engineering, manufacturing and supplier quality support in Asia.";

const setLink = (rel: string, hreflang: string | null, href: string) => {
  const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]`;
  let el = document.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    if (hreflang) el.setAttribute("hreflang", hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
};

export const usePageMeta = (title?: string, description?: string) => {
  const { pathname } = useLocation();

  useEffect(() => {
    const pathLang = pathname.split("/")[1];
    const lang = pathLang === "fr" || pathLang === "de" ? pathLang : "en";
    const localizedTitle = title?.replace(/ Case Study$/, lang === "fr" ? " | Étude de cas" : lang === "de" ? " | Fallstudie" : " | Case Study");
    document.title = localizedTitle ? `${localizedTitle} | LEANOVEX Consulting` : DEFAULT_TITLE;

    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", description ?? DEFAULT_DESCRIPTION);
    }

    document.documentElement.lang = lang;

    const restOfPath = pathname.replace(/^\/(en|fr|de)/, "");
    setLink("canonical", null, `${SITE_URL}/${lang}${restOfPath}`);
    setLink("alternate", "en", `${SITE_URL}/en${restOfPath}`);
    setLink("alternate", "fr", `${SITE_URL}/fr${restOfPath}`);
    setLink("alternate", "de", `${SITE_URL}/de${restOfPath}`);
    setLink("alternate", "x-default", `${SITE_URL}/en${restOfPath}`);

    return () => {
      document.title = DEFAULT_TITLE;
      if (meta) {
        meta.setAttribute("content", DEFAULT_DESCRIPTION);
      }
    };
  }, [title, description, pathname]);
};
