import { Link } from "react-router-dom";
import { ClientLogo } from "../components/ClientLogo";
import { TestimonialsSection } from "../components/TestimonialsSection";
import { useAuth } from "../context/useAuth";
import { useLanguage } from "../context/useLanguage";
import { PORTFOLIO_PROJECTS } from "../data/portfolio";
import { usePageMeta } from "../hooks/usePageMeta";
import { marketing } from "../i18n/marketing";
import { expertise, resourceSlugs, serviceSlugs } from "../i18n/expertise";
import { LeadershipBlock } from "./Leadership";

export const Home = () => {
  const { user } = useAuth();
  const { t, language } = useLanguage();
  const copy = marketing[language];
  const details = expertise[language];

  usePageMeta(t.home.metaTitle, t.home.metaDescription);
  const contact = `/${language}/contact`;
  const guide = `/${language}/audit-guide`;

  return (
    <>
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-[1.09fr_0.91fr] lg:py-24">
          <div>
            {user && <p className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1 text-sm text-blue-100">{t.nav.welcomeBack} {user.name}</p>}
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">{copy.heroTitle}</h1>
            <p className="mt-5 text-lg font-medium leading-relaxed text-blue-100 sm:text-xl">{copy.heroSubtitle}</p>
            <p className="mt-4 max-w-xl leading-relaxed text-blue-200">{copy.heroBody}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to={contact} className="rounded-md bg-blue-600 px-6 py-3 text-center font-semibold shadow-lg shadow-blue-950/30 transition hover:bg-blue-500">{copy.discuss}</Link>
              <Link to={guide} className="rounded-md border border-white/30 px-6 py-3 text-center font-semibold transition hover:bg-white/10">{t.home.downloadGuide}</Link>
            </div>
          </div>
          <figure className="overflow-hidden rounded-2xl border border-white/20 bg-blue-950/45 shadow-xl">
            <img src="/images/kanban-fai-reconstruction.webp" alt={copy.heroImageAlt} className="h-auto w-full object-contain" width="1754" height="897" />
            <figcaption className="px-4 py-3 text-sm text-blue-100"><span className="block font-semibold">{copy.heroImageCaption}</span><span className="mt-1 block text-blue-200">{copy.heroImageDescription}</span></figcaption>
          </figure>
        </div>
      </section>
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-6xl divide-y divide-slate-200 px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {copy.proof.map((proof) => <p key={proof} className="flex items-center justify-center px-4 py-5 text-center text-sm font-semibold text-blue-950 sm:py-7">{proof}</p>)}
        </div>
      </section>
      <section id="services" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-16 sm:py-20">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl">{copy.servicesTitle}</h2>
          <p className="mt-3 max-w-2xl text-slate-600">{copy.servicesSubtitle}</p>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {copy.services.map((service, index) => (
            <article key={service.title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-900">0{index + 1}</span>
              <h3 className="text-xl font-bold text-blue-950">{service.title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-slate-600">{service.description}</p>
              <div className="mt-6 border-t border-slate-100 pt-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{copy.deliverables}</p>
                <ul className="flex flex-wrap gap-2">
                  {service.outputs.map((output) => <li key={output} className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">{output}</li>)}
                </ul>
              </div>
              <Link to={`/${language}/services/${serviceSlugs[index]}`} className="mt-5 inline-block font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-900">{details.visit} →</Link>
            </article>
          ))}
        </div>
      </section>
      <LeadershipBlock />
      <section className="bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-[0.85fr_1.15fr]">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-blue-950">{copy.whenTitle}</h2>
            <Link to={contact} className="mt-5 inline-block font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-900">{copy.discuss} →</Link>
          </div>
          <ul className="space-y-3">
            {copy.scenarios.map((scenario) => <li key={scenario} className="flex gap-3 rounded-lg border border-slate-200 bg-white p-4 text-slate-700"><span aria-hidden="true" className="font-bold text-blue-700">✓</span><span>{scenario}</span></li>)}
          </ul>
        </div>
      </section>
      <section id="portfolio" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-16">
        <h2 className="text-center text-3xl font-bold tracking-tight text-blue-950">{copy.projectsTitle}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">{copy.projectsSubtitle}</p>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {PORTFOLIO_PROJECTS.map((project) => (
            <Link key={project.slug} to={`/${language}/portfolio/${project.slug}`} className="flex h-20 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-sm">
              <ClientLogo name={project.name} logo={project.logo} className="h-10" />
            </Link>
          ))}
        </div>
      </section>
      <TestimonialsSection />
      <section className="mx-auto max-w-6xl px-6 pt-16">
        <h2 className="text-3xl font-bold text-blue-950">{details.resourcesTitle}</h2>
        <p className="mt-3 text-slate-600">{details.resourcesSubtitle}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {details.resources.slice(0, 4).map((item, i) => <Link key={item.title} to={`/${language}/resources/${resourceSlugs[i]}`} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:border-blue-300"><h3 className="text-lg font-bold text-blue-950">{item.title}</h3><p className="mt-3 text-slate-600">{item.summary}</p></Link>)}
        </div>
        <Link to={`/${language}/resources`} className="mt-6 inline-block rounded-md border border-blue-800 px-5 py-3 font-semibold text-blue-900 transition hover:bg-blue-50">{details.allResources} →</Link>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
        <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-6 md:flex-row md:items-center md:p-9">
          <div>
            <h2 className="text-xl font-bold text-blue-950">{copy.guideTitle}</h2>
            <p className="mt-2 text-slate-600">{copy.guideBody}</p>
          </div>
          <Link to={guide} className="shrink-0 rounded-md border border-blue-800 px-5 py-3 text-center font-semibold text-blue-900 transition hover:bg-blue-50">{copy.guideCTA}</Link>
        </div>
      </section>
      <section className="bg-blue-950 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-3xl font-bold">{copy.bottomTitle}</h2>
          <p className="mt-4 text-blue-100">{copy.bottomBody}</p>
          <Link to={contact} className="mt-7 inline-block rounded-md bg-blue-600 px-8 py-3 font-semibold shadow-lg shadow-blue-950/30 transition hover:bg-blue-500">{copy.discuss}</Link>
        </div>
      </section>
    </>
  );
};
