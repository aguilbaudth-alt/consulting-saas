import { ReactNode, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Language, translations } from "../i18n/translations";
import { LANG_STORAGE_KEY, LanguageContext } from "./useLanguage";
const DEFAULT_LANGUAGE: Language = "en";

const detectLangFromPath = (pathname: string): Language | null => {
  const match = pathname.match(/^\/(en|fr|de)(?:\/|$)/);
  return match ? (match[1] as Language) : null;
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const urlLang = detectLangFromPath(location.pathname);
  const storedLanguage = window.localStorage.getItem(LANG_STORAGE_KEY);
  const fallbackLanguage: Language =
    storedLanguage === "fr" || storedLanguage === "de" ? storedLanguage : DEFAULT_LANGUAGE;
  const language: Language = urlLang ?? fallbackLanguage;

  useEffect(() => {
    window.localStorage.setItem(LANG_STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (nextLang: Language) => {
    if (nextLang === language) return;
    const rest = urlLang ? location.pathname.slice(3) : location.pathname;
    const newPath = `/${nextLang}${rest === "/" ? "" : rest}`;
    navigate(`${newPath}${location.search}${location.hash}`);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
};
