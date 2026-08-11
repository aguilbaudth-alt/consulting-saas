import { useAuth } from "../context/useAuth";
import { useLanguage } from "../context/useLanguage";

export const Login = () => {
  const { login } = useAuth();
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-sm text-center">
      <h1 className="mb-4 text-2xl font-semibold text-slate-900">{t.authPages.signInTitle}</h1>
      <p className="mb-6 text-sm text-slate-600">{t.authPages.signInBody}</p>
      <button
        onClick={() => login()}
        className="w-full rounded-md bg-slate-900 px-3 py-2 text-white hover:bg-slate-800"
      >
        {t.authPages.signInButton}
      </button>
    </div>
  );
};
