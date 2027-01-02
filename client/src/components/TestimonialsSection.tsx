import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/useLanguage";
import type { Language } from "../i18n/translations";
import { TESTIMONIALS } from "../data/testimonials";
import { PORTFOLIO_PROJECTS } from "../data/portfolio";
import { ClientLogo } from "./ClientLogo";

const resolveName = (name: string | Record<Language, string>, language: Language) =>
  typeof name === "string" ? name : name[language];

const projectSlugs: Record<string, string> = { PUR: "pur", Driessen: "driessen", "Renault Nissan": "renault-nissan" };
const projectLabel = { en: "View the project", fr: "Voir le projet", de: "Projekt ansehen" };

const Avatar = ({ name, photo }: { name: string; photo: string }) => {
  const [failed, setFailed] = useState(false);
  const initials = name.split(" ").map((part) => part[0]).join("").toUpperCase();
  return failed ? (
    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-900">{initials}</div>
  ) : (
    <img src={photo} alt={name} width={56} height={56} loading="lazy" className="h-14 w-14 shrink-0 rounded-full object-cover" onError={() => setFailed(true)} />
  );
};

export const TestimonialsSection = () => {
  const { t, language } = useLanguage();
  return (
    <section id="testimonials" className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-2xl font-bold text-blue-950 sm:text-3xl">{t.testimonials.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">{t.testimonials.subtitle}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((testimonial) => {
            const name = resolveName(testimonial.name, language);
            const title = resolveName(testimonial.title, language);
            const project = PORTFOLIO_PROJECTS.find((p) => p.slug === (testimonial.projectSlug ?? projectSlugs[testimonial.company]));
            const sentences = testimonial.quote[language].split(/(?<=\.)\s+/);
            const emphasisIndex = name === "Greg Carmer" || name === "Sylvain Blin" ? 1 : 0;
            return (
              <figure key={name} className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <div aria-hidden="true" className="mb-3 flex h-8 items-center font-serif text-5xl leading-none text-blue-400">“</div>
                <blockquote className="flex-1 text-base leading-relaxed text-slate-600">
                  {sentences.map((sentence, index) => <span key={index}>{index > 0 ? " " : ""}{index === emphasisIndex ? <strong className="font-semibold text-blue-950">{sentence}</strong> : sentence}</span>)}
                </blockquote>
                <figcaption className="mt-7 border-t border-slate-100 pt-5">
                  <div className="flex items-center gap-3">
                    <Avatar name={name} photo={testimonial.photo} />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-blue-950">{name}</p>
                      <p className="mt-0.5 text-sm leading-snug text-slate-500">{title ? `${title} · ` : ""}{testimonial.company}</p>
                    </div>
                    {project && <div className="flex h-10 w-20 shrink-0 items-center justify-center"><ClientLogo name={testimonial.company} logo={testimonial.companyLogo ?? project.logo} className="max-h-9 max-w-[5rem]" /></div>}
                  </div>
                  {project && <Link to={`/${language}/portfolio/${project.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-800 hover:text-blue-600">{projectLabel[language]} <span aria-hidden="true">→</span></Link>}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
};
