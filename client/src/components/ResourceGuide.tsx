import type { Language } from "../i18n/translations";
import guideData from "../i18n/resourceDeepDives.json";

interface GuideSection {
  title: string;
  paragraphs: string[];
  checklist?: string[];
  table?: { headers: string[]; rows: string[][] };
  callout?: string;
}
interface Guide {
  sections: GuideSection[];
  takeaway: string;
}
const guides: Record<string, Record<Language, Guide>> = guideData;
const labels = {
  en: { contents: "Field guide: three practical chapters", checklist: "Apply it in the field", table: "Working template", note: "In practice", takeaway: "The essential takeaway", chapter: "Chapter" },
  fr: { contents: "Guide de terrain : trois chapitres pratiques", checklist: "À appliquer sur le terrain", table: "Grille de travail", note: "En pratique", takeaway: "L’essentiel à retenir", chapter: "Chapitre" },
  de: { contents: "Praxisleitfaden: drei Kapitel", checklist: "In der Praxis anwenden", table: "Arbeitsvorlage", note: "In der Praxis", takeaway: "Das Wichtigste auf einen Blick", chapter: "Kapitel" },
} as const;

export function ResourceGuide({ slug, language }: { slug: string; language: Language }) {
  const guide = guides[slug]?.[language];
  if (!guide) return null;
  const copy = labels[language];
  return (
    <div className="mt-10 space-y-10">
      <nav aria-label={copy.contents} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
        <h2 className="text-xl font-bold text-blue-950">{copy.contents}</h2>
        <ol className="mt-4 space-y-3">
          {guide.sections.map((section, index) => (
            <li key={section.title}><a href={`#guide-chapter-${index + 1}`} className="flex items-start gap-3 font-semibold leading-snug text-blue-800 hover:underline"><span className="shrink-0 rounded-md bg-blue-100 px-2 py-1 text-xs text-blue-900">{String(index + 1).padStart(2, "0")}</span><span>{section.title.replace(/^\d+\.\s*/, "")}</span></a></li>
          ))}
        </ol>
      </nav>
      {guide.sections.map((section, index) => (
        <section key={section.title} id={`guide-chapter-${index + 1}`} className="scroll-mt-32 border-t border-slate-200 pt-8 sm:pt-10">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-700">{copy.chapter} {index + 1} / 3</p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-blue-950 sm:text-3xl">{section.title.replace(/^\d+\.\s*/, "")}</h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-700 sm:text-lg">
            {section.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
          </div>
          {section.table && (
            <div className="mt-7">
              <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-blue-900">{copy.table}</h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table className="w-full min-w-[34rem] border-collapse text-left text-sm leading-relaxed text-slate-700">
                  <thead className="bg-blue-950 text-white"><tr>{section.table.headers.map((header, i) => <th key={i} scope="col" className="px-4 py-3 font-semibold">{header}</th>)}</tr></thead>
                  <tbody>{section.table.rows.map((row, r) => <tr key={r} className="border-t border-slate-200 even:bg-slate-50">{row.map((cell, c) => c === 0 ? <th key={c} scope="row" className="px-4 py-3 align-top font-semibold text-blue-950">{cell}</th> : <td key={c} className="px-4 py-3 align-top">{cell}</td>)}</tr>)}</tbody>
                </table>
              </div>
            </div>
          )}
          {section.checklist && section.checklist.length > 0 && (
            <div className="mt-7 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
              <h3 className="font-bold text-blue-950">{copy.checklist}</h3>
              <ul className="mt-3 space-y-3 text-slate-700">{section.checklist.map((item, i) => <li key={i} className="flex gap-3 leading-relaxed"><span aria-hidden="true" className="mt-1.5 h-4 w-4 shrink-0 rounded border border-blue-700 bg-white"/><span>{item}</span></li>)}</ul>
            </div>
          )}
          {section.callout && <aside className="mt-7 rounded-r-xl border-l-4 border-blue-600 bg-blue-50 p-5 text-slate-700"><h3 className="mb-2 font-bold text-blue-950">{copy.note}</h3><p className="leading-relaxed">{section.callout}</p></aside>}
        </section>
      ))}
      <aside className="rounded-2xl bg-blue-950 p-6 text-white sm:p-8"><h2 className="text-xl font-bold">{copy.takeaway}</h2><p className="mt-3 leading-relaxed text-blue-100">{guide.takeaway}</p></aside>
    </div>
  );
}
