import { useAuth } from "../context/useAuth";
import { useLanguage } from "../context/useLanguage";

export const Register = () => {
  const { register } = useAuth();
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-sm text-center">
      <h1 className="mb-4 text-2xl font-semibold text-slate-900">{t.authPages.registerTitle}</h1>
      <p className="mb-6 text-sm text-slate-600">{t.authPages.registerBody}</p>
      <button
        onClick={() => register()}
        className="w-full rounded-md bg-slate-900 px-3 py-2 text-white hover:bg-slate-800"
      >
        {t.authPages.registerButton}
      </button>
    </div>
  );
};
