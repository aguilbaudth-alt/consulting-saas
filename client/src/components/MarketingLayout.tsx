import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { useLanguage } from "../context/useLanguage";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { marketing } from "../i18n/marketing";

export const MarketingLayout = () => {
  const { user, logout } = useAuth();
  const { t, language } = useLanguage();
  const copy = marketing[language];
  const [menuOpen, setMenuOpen] = useState(false);
  const routes = [
    { to: `/${language}#services`, label: copy.nav.services },
    { to: `/${language}/leadership`, label: language === "de" ? "Führung" : "Leadership" },
    { to: `/${language}#portfolio`, label: copy.nav.projects },
    { to: `/${language}/resources`, label: copy.nav.resources },
    { to: `/${language}/about`, label: copy.nav.about },
    { to: `/${language}/contact`, label: copy.nav.contact },
  ];
  const contact = `/${language}/contact`;
  const signInArea = user ? (
    <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-slate-300">
      <span>{t.nav.welcomeBack} {user.name.split(" ")[0]}</span>
      <button onClick={logout} className="rounded-md border border-slate-500 px-3 py-1.5 transition hover:bg-slate-800">{t.nav.signOut}</button>
    </div>
  ) : (
    <Link to="/login" className="text-sm font-medium text-slate-300 hover:text-white">{t.nav.signIn}</Link>
  );

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3 lg:px-6 lg:py-4 min-[1100px]:flex-nowrap">
          <Link to={`/${language}`} onClick={() => setMenuOpen(false)} className="shrink-0"><img src="/leanovex-logo.svg" alt="LEANOVEX Consulting" width={448} height={104} className="h-auto w-40 sm:w-52" /></Link>
          <nav className="hidden shrink-0 items-center gap-3 min-[1100px]:flex xl:gap-4">
            {routes.map((route) => <Link key={route.to} to={route.to} className="whitespace-nowrap text-sm font-medium text-slate-600 hover:text-blue-900">{route.label}</Link>)}
          </nav>
          <div className="hidden shrink-0 items-center gap-3 min-[1100px]:flex">
            <LanguageSwitcher />
            <Link to={contact} className="whitespace-nowrap rounded-md bg-blue-800 px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-blue-700">{copy.discuss}</Link>
          </div>
          <div className="flex items-center gap-2 min-[1100px]:hidden">
            <LanguageSwitcher />
            <button type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={copy.nav.menu} aria-expanded={menuOpen} className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-600">{menuOpen ? "✕" : "☰"}</button>
          </div>
          <Link to={contact} onClick={() => setMenuOpen(false)} className="w-full rounded-md bg-blue-800 px-3 py-2 text-center text-sm font-semibold text-white transition hover:bg-blue-700 min-[1100px]:hidden">{copy.discuss}</Link>
        </div>
        {menuOpen && (
          <nav className="border-t border-slate-100 px-6 py-4 min-[1100px]:hidden">
            <div className="flex flex-col items-start gap-4">
              {routes.map((route) => <Link key={route.to} to={route.to} onClick={() => setMenuOpen(false)} className="whitespace-nowrap text-sm font-medium text-slate-600 hover:text-blue-900">{route.label}</Link>)}
              </div>
          </nav>
        )}
      </header>
      <main><Outlet /></main>
      <footer className="bg-slate-950 py-10 text-slate-400">
        <div className="mx-auto max-w-6xl px-6 text-center text-sm">
          <Link to={`/${language}`} className="inline-block"><img src="/leanovex-logo-dark.svg" alt="LEANOVEX Consulting" width={448} height={104} className="h-auto w-56" /></Link>
          <p className="mt-2">{copy.footer}</p>
          <nav className="mt-5 flex flex-wrap justify-center gap-5">
            {routes.map((route) => <Link key={route.to} to={route.to} className="text-slate-200 hover:text-white">{route.label}</Link>)}
          </nav>
          <div className="mt-5 flex justify-center">{signInArea}</div>
          <p className="mt-4">&copy; 2014 LEANOVEX Consulting. {t.footer.rights}</p>
        </div>
      </footer>
    </div>
  );
};
