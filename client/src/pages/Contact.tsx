import { FormEvent, useState } from "react";
import { submitLead } from "../api/leads";
import { useLanguage } from "../context/useLanguage";
import { usePageMeta } from "../hooks/usePageMeta";
import { marketing } from "../i18n/marketing";

interface FormState {
  name: string;
  email: string;
  company: string;
  message: string;
}

const initialForm: FormState = { name: "", email: "", company: "", message: "" };

export const Contact = () => {
  const { t, language } = useLanguage();
  const copy = marketing[language];
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  usePageMeta(t.contact.metaTitle, t.contact.metaDescription);

  const handleChange =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.company || !form.message) {
      setError(t.contact.requiredError);
      return;
    }
    setError(null);
    setIsSubmitting(true);
    try {
      await submitLead({ ...form, source: "contact", lang: language });
      setSubmitted(true);
    } catch (err) {
      console.error("[Contact] Failed to submit consultation request:", err);
      setError(t.contact.genericError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid items-start gap-8 md:grid-cols-[0.9fr_1.1fr] md:gap-12">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-blue-950">{copy.discuss}</h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">{copy.contactSubtitle}</p>
            <h2 className="mt-8 text-xl font-bold text-blue-950">{copy.contactNextTitle}</h2>
            <ol className="mt-4 space-y-3">
              {copy.contactNext.map((step, index) => <li key={step} className="flex gap-3 text-slate-700"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-900">{index + 1}</span><span>{step}</span></li>)}
            </ol>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {submitted ? (
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                ✓
              </div>
              <h2 className="text-xl font-semibold text-blue-950">{t.contact.successTitle}</h2>
              <p className="mt-2 text-slate-600">
                {t.contact.successBody} {form.name.split(" ")[0]}. {t.contact.successBodyMid}{" "}
                {form.email} {t.contact.successBodyEnd}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  {t.contact.fieldName}
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange("name")}
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  {t.contact.fieldEmail}
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange("email")}
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  {t.contact.fieldCompany}
                </label>
                <input
                  type="text"
                  required
                  value={form.company}
                  onChange={handleChange("company")}
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  {t.contact.fieldMessage}
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={handleChange("message")}
                  placeholder={copy.contactMessagePlaceholder}
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-md bg-blue-950 px-3 py-2.5 font-semibold text-white transition hover:bg-blue-900 disabled:opacity-50"
              >
                {isSubmitting ? t.contact.submitting : copy.contactSend}
              </button>
            </form>
          )}
          </div>
        </div>
      </div>
    </section>
  );
};
