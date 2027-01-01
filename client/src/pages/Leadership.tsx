import { Link } from "react-router-dom";
import { useLanguage } from "../context/useLanguage";
import { usePageMeta } from "../hooks/usePageMeta";
import { leadership } from "../i18n/leadership";

export const LeadershipBlock = () => {
  const { language } = useLanguage();
  const copy = leadership[language];
  return (
    <section id="leadership" className="mx-auto max-w-6xl scroll-mt-28 px-6 pb-16">
      <div className="grid overflow-hidden rounded-2xl border border-blue-100 bg-blue-50 shadow-sm md:grid-cols-[1.3fr_0.7fr]">
        <div className="p-7 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-700">{copy.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl">{copy.title}</h2>
          <p className="mt-3 font-semibold leading-relaxed text-blue-900">{copy.headline}</p>
          <p className="mt-3 leading-relaxed text-slate-600">{copy.summary}</p>
          <Link to={`/${language}/leadership`} className="mt-6 inline-block rounded-md bg-blue-800 px-5 py-3 font-semibold text-white transition hover:bg-blue-700">{copy.explore} →</Link>
        </div>
        <div className="flex flex-col justify-center gap-3 border-t border-blue-100 bg-white/70 p-7 md:border-l md:border-t-0 sm:p-9">
          {copy.situations.map(([title],i) => <p key={title} className="flex items-center gap-3 font-medium text-blue-950"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-800">0{i+1}</span>{title}</p>)}
        </div>
      </div>
    </section>
  );
};

export const Leadership = () => {
  const { language } = useLanguage();
  const copy = leadership[language];
  const contact = `/${language}/contact`;
  usePageMeta(copy.title, copy.meta);
  return <>
    <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-9 px-6 py-16 md:grid-cols-[1.15fr_0.85fr] lg:py-20">
        <div><p className="text-xs font-semibold uppercase tracking-widest text-blue-200">{copy.eyebrow}</p><h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{copy.title}</h1><p className="mt-5 text-xl font-medium leading-relaxed text-blue-100">{copy.headline}</p><p className="mt-4 leading-relaxed text-blue-200">{copy.summary}</p><Link to={contact} className="mt-7 inline-block rounded-md bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-500">{copy.cta}</Link></div>
        <div className="rounded-2xl border border-white/20 bg-white/10 p-7"><h2 className="text-lg font-semibold text-blue-100">{copy.methodTitle}</h2><div className="mt-5 grid gap-3">{copy.steps.map(([num,title]) => <div key={num} className="flex items-center gap-4 rounded-lg border border-white/15 bg-blue-950/40 p-4"><span className="font-bold text-blue-200">{num}</span><span className="text-xl font-semibold">{title}</span></div>)}</div></div>
      </div>
    </section>
    <section className="mx-auto max-w-6xl px-6 py-14"><h2 className="max-w-3xl text-3xl font-bold text-blue-950">{copy.audienceTitle}</h2><p className="mt-4 max-w-3xl leading-relaxed text-slate-600">{copy.audience}</p><h2 className="mt-12 text-3xl font-bold text-blue-950">{copy.situationsTitle}</h2><div className="mt-6 grid gap-5 md:grid-cols-3">{copy.situations.map(([title,body],i) => <article key={title} className="rounded-xl border border-slate-200 p-6 shadow-sm"><span className="font-bold text-blue-700">0{i+1}</span><h3 className="mt-3 text-xl font-bold text-blue-950">{title}</h3><p className="mt-3 leading-relaxed text-slate-600">{body}</p></article>)}</div></section>
    <section className="bg-slate-50 py-14"><div className="mx-auto max-w-6xl px-6"><h2 className="text-3xl font-bold text-blue-950">{copy.methodTitle}</h2><p className="mt-4 max-w-3xl leading-relaxed text-slate-600">{copy.methodIntro}</p><div className="mt-8 grid gap-5 md:grid-cols-3">{copy.steps.map(([num,title,body]) => <article key={num} className="rounded-xl border border-blue-100 bg-white p-6"><span className="text-xs font-bold text-blue-600">{num}</span><h3 className="mt-2 text-xl font-bold text-blue-950">{title}</h3><p className="mt-3 leading-relaxed text-slate-600">{body}</p></article>)}</div></div></section>
    <section className="mx-auto max-w-6xl px-6 py-14"><h2 className="text-3xl font-bold text-blue-950">{copy.formatTitle}</h2><div className="mt-6 grid gap-5 md:grid-cols-3">{copy.format.map(([title,body]) => <div key={title} className="border-l-2 border-blue-700 pl-5"><h3 className="text-xl font-bold text-blue-950">{title}</h3><p className="mt-3 leading-relaxed text-slate-600">{body}</p></div>)}</div><p className="mt-8 rounded-xl border border-blue-100 bg-blue-50 p-6 leading-relaxed text-slate-700">{copy.credibility}</p></section>
    <section className="bg-blue-950 py-14 text-center text-white"><div className="mx-auto max-w-3xl px-6"><h2 className="text-3xl font-bold">{copy.ctaTitle}</h2><p className="mt-4 leading-relaxed text-blue-100">{copy.ctaBody}</p><Link to={contact} className="mt-7 inline-block rounded-md bg-blue-600 px-7 py-3 font-semibold hover:bg-blue-500">{copy.cta}</Link></div></section>
  </>;
};
