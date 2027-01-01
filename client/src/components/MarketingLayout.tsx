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
  const offerLabels = {
    en: { consulting: "Industrial consulting", coaching: "Leadership coaching" },
    fr: { consulting: "Conseil industriel", coaching: "Coaching managérial" },
    de: { consulting: "Industrieberatung", coaching: "Führungskräfte-Coaching" },
  }[language];
  const serviceRoutes = [
    { to: `/${language}#services`, label: offerLabels.consulting },
    { to: `/${language}/leadership`, label: offerLabels.coaching },
  ];
  const routes = [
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
          <nav className="hidden shrink-0 items-center gap-4 min-[1100px]:flex xl:gap-5">
            <details className="group relative" onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.removeAttribute("open"); }} onKeyDown={(event) => { if (event.key === "Escape") { event.currentTarget.removeAttribute("open"); event.currentTarget.querySelector("summary")?.focus(); } }}>
              <summary className="flex cursor-pointer list-none items-center gap-1.5 whitespace-nowrap text-sm font-medium text-slate-600 hover:text-blue-900 [&::-webkit-details-marker]:hidden">
                {copy.nav.services}<svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 transition-transform group-open:rotate-180"><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 0 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z" clipRule="evenodd" /></svg>
              </summary>
              <div className="absolute left-0 top-full z-40 mt-3 min-w-[14rem] rounded-lg border border-slate-200 bg-white p-1.5 shadow-lg">
                {serviceRoutes.map((route) => <Link key={route.to} to={route.to} onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")} className="block whitespace-nowrap rounded-md px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-900">{route.label}</Link>)}
              </div>
            </details>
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
              <div className="space-y-3">
                <div className="text-sm font-semibold text-slate-700">{copy.nav.services}</div>
                <div className="flex flex-col gap-3 border-l border-slate-200 pl-3">
                  {serviceRoutes.map((route) => <Link key={route.to} to={route.to} onClick={() => setMenuOpen(false)} className="text-sm font-medium text-slate-600 hover:text-blue-900">{route.label}</Link>)}
                </div>
              </div>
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
            {[...serviceRoutes, ...routes].map((route) => <Link key={route.to} to={route.to} className="text-slate-200 hover:text-white">{route.label}</Link>)}
          </nav>
          <div className="mt-5 flex justify-center">{signInArea}</div>
          <p className="mt-4">&copy; 2014 LEANOVEX Consulting. {t.footer.rights}</p>
        </div>
      </footer>
    </div>
  );
};
