import { Link } from "react-router-dom";
import { useLanguage } from "../context/useLanguage";
import { usePageMeta } from "../hooks/usePageMeta";
import { marketing } from "../i18n/marketing";

export const About = () => {
  const { t, language } = useLanguage();
  const copy = marketing[language];
  usePageMeta(t.about.metaTitle, t.about.metaDescription);

  return (
    <>
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-5xl items-start gap-10 px-6 md:grid-cols-[0.75fr_1.25fr] md:gap-14">
          <aside className="flex flex-col items-center md:items-start">
            <img src="/about/antoine-guilbaud.jpg" alt={t.about.name} className="aspect-square w-full max-w-xs rounded-2xl object-cover shadow-lg" width="900" height="900" />
            <a href="https://www.linkedin.com/in/guilbaudantoine/" target="_blank" rel="noopener noreferrer" className="mt-5 inline-block rounded-md border border-blue-800 px-5 py-3 text-center text-sm font-semibold text-blue-900 transition hover:bg-blue-50">{copy.linkedIn} ↗</a>
          </aside>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">{t.about.role}</p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-blue-950 sm:text-5xl">{t.about.name}</h1>
            <p className="mt-6 text-xl font-medium leading-relaxed text-blue-950">{copy.aboutIntro}</p>
            <div className="mt-5 space-y-4 leading-relaxed text-slate-700">
              {copy.aboutParagraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
            <p className="mt-6 border-l-4 border-blue-700 pl-4 text-sm font-medium text-blue-950">{copy.qualification}</p>
          </div>
        </div>
      </section>
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-3xl font-bold tracking-tight text-blue-950">{copy.careerTitle}</h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {copy.career.map((item) => <li key={item.company} className="rounded-xl border border-slate-200 bg-white p-5"><p className="text-xs font-semibold tracking-wide text-blue-700">{item.period}</p><h3 className="mt-2 text-xl font-bold text-blue-950">{item.company}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p></li>)}
          </ol>
          <div className="mt-5 rounded-xl bg-blue-950 p-6 text-white"><p className="text-lg font-bold">LEANOVEX</p><p className="mt-2 text-blue-100">{copy.founderNote}</p></div>
        </div>
      </section>
      <section className="bg-blue-950 py-16 text-center text-white">
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="text-2xl font-bold sm:text-3xl">{copy.bottomTitle}</h2>
          <Link to={`/${language}/contact`} className="mt-8 inline-block rounded-md bg-blue-600 px-8 py-3 font-semibold shadow-lg shadow-blue-950/30 transition hover:bg-blue-500">{copy.discuss}</Link>
        </div>
      </section>
    </>
  );
};
