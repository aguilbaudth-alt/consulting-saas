import { Link, Navigate, useParams } from "react-router-dom";
import { useLanguage } from "../context/useLanguage";
import { usePageMeta } from "../hooks/usePageMeta";
import { expertise, resourceSlugs, serviceSlugs } from "../i18n/expertise";
import { marketing } from "../i18n/marketing";
import { ResourceGuide } from "../components/ResourceGuide";

export const ExpertisePage = ({ resource = false }: { resource?: boolean }) => {
  const { slug } = useParams();
  const { language } = useLanguage();
  const copy = marketing[language];
  const detail = expertise[language];
  const index = (resource ? resourceSlugs : serviceSlugs).findIndex((key) => key === slug);
  const service = copy.services[index];
  const serviceDetail = detail.services[index];
  const article = detail.resources[index];
  const title = resource ? article?.title : service?.title;
  const description = resource ? article?.summary : serviceDetail?.description;
  usePageMeta(title, description);
  if (!title) return <Navigate to={`/${language}#services`} replace />;
  return (
    <article className="mx-auto max-w-4xl px-6 py-14 sm:py-20">
      <Link to={resource ? `/${language}/resources` : `/${language}#services`} className="text-sm font-semibold text-blue-700 hover:underline">← {resource ? detail.resourcesTitle : detail.back}</Link>
      <h1 className="mt-6 text-3xl font-bold tracking-tight text-blue-950 sm:text-5xl">{title}</h1>
      <p className="mt-5 text-xl leading-relaxed text-slate-700">{description}</p>
      {resource ? <>
        <p className="mt-4 text-sm text-slate-500">{detail.author}</p>
        <ResourceGuide slug={resourceSlugs[index]} language={language} />
        <h2 className="mt-12 text-2xl font-bold text-blue-950">{{ en: "Quick recap: five steps", fr: "Récapitulatif : cinq étapes", de: "Kurzüberblick: fünf Schritte" }[language]}</h2>
        <ol className="mt-6 space-y-8">
          {article.steps.map((step, i) => <li key={step.title}><h2 className="text-xl font-bold text-blue-950">{i + 1}. {step.title}</h2><p className="mt-2 leading-relaxed text-slate-700">{step.body}</p></li>)}
        </ol>
        <Link to={`/${language}/audit-guide`} className="mt-8 inline-block font-semibold text-blue-700 underline">{copy.guideCTA}</Link>
      </> : <>
        <h2 className="mt-10 text-2xl font-bold text-blue-950">{detail.when}</h2>
        <ul className="mt-4 list-disc space-y-3 pl-6 leading-relaxed text-slate-700">{serviceDetail.situations.map((s) => <li key={s}>{s}</li>)}</ul>
        <h2 className="mt-10 text-2xl font-bold text-blue-950">{detail.approach}</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-6 leading-relaxed text-slate-700">{serviceDetail.approach.map((s) => <li key={s}>{s}</li>)}</ol>
        <h2 className="mt-10 text-2xl font-bold text-blue-950">{copy.deliverables}</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">{service.outputs.map((s) => <li key={s} className="rounded-lg border border-slate-200 bg-slate-50 p-4 font-medium text-slate-700">{s}</li>)}</ul>
      </>}
      <div className="mt-12 rounded-2xl bg-blue-950 p-7 text-white">
        <h2 className="text-xl font-bold">{copy.bottomTitle}</h2>
        <p className="mt-2 text-blue-100">{copy.bottomBody}</p>
        <Link to={`/${language}/contact`} className="mt-5 inline-block rounded-md bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-500">{copy.discuss}</Link>
      </div>
      <h2 className="mt-10 text-xl font-bold text-blue-950">{detail.otherServices}</h2>
      <ul className="mt-3 space-y-2">{copy.services.map((s, i) => (!resource && i === index) ? null : <li key={s.title}><Link className="font-medium text-blue-700 underline" to={`/${language}/services/${serviceSlugs[i]}`}>{s.title}</Link></li>)}</ul>
      <h2 className="mt-7 text-xl font-bold text-blue-950">{detail.moreResources}</h2>
      <ul className="mt-3 space-y-2">{detail.resources.map((s, i) => (resource && i === index) ? null : <li key={s.title}><Link className="font-medium text-blue-700 underline" to={`/${language}/resources/${resourceSlugs[i]}`}>{s.title}</Link></li>)}</ul>
    </article>
  );
};
