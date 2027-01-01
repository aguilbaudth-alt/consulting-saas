import { Link } from "react-router-dom";
import { useLanguage } from "../context/useLanguage";
import { usePageMeta } from "../hooks/usePageMeta";
import { expertise, resourceSlugs } from "../i18n/expertise";
import { marketing } from "../i18n/marketing";

export const Resources = () => {
  const { language } = useLanguage();
  const detail = expertise[language];
  const copy = marketing[language];
  usePageMeta(detail.resourcesTitle, detail.resourcesSubtitle);
  return (
    <section className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
      <h1 className="text-3xl font-bold tracking-tight text-blue-950 sm:text-5xl">{detail.resourcesTitle}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-700">{detail.resourcesSubtitle}</p>
      <p className="mt-4 text-sm text-slate-500">{detail.author}</p>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {detail.resources.map((article, i) => (
          <Link key={resourceSlugs[i]} to={`/${language}/resources/${resourceSlugs[i]}`} className="group flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-300 hover:shadow-md">
            <span className="mb-3 text-xs font-semibold tracking-wide text-blue-700">{String(i + 1).padStart(2, "0")}</span>
            <h2 className="text-xl font-bold text-blue-950 group-hover:text-blue-700">{article.title}</h2>
            <p className="mt-3 flex-1 leading-relaxed text-slate-600">{article.summary}</p>
            <span aria-hidden="true" className="mt-4 font-semibold text-blue-700">→</span>
          </Link>
        ))}
      </div>
      <div className="mt-10 rounded-2xl bg-slate-50 p-6 sm:p-8">
        <h2 className="text-xl font-bold text-blue-950">{copy.guideTitle}</h2>
        <p className="mt-2 text-slate-600">{copy.guideBody}</p>
        <Link to={`/${language}/audit-guide`} className="mt-4 inline-block font-semibold text-blue-700 underline">{copy.guideCTA}</Link>
      </div>
    </section>
  );
};
