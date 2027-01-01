import { Outlet } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { useLanguage } from "../context/useLanguage";

export const Layout = () => {
  const { user, logout } = useAuth();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <img src="/leanovex-logo.svg" alt="LEANOVEX Consulting" width={448} height={104} className="h-auto w-44" />
          {user && (
            <div className="flex items-center gap-4 text-sm text-slate-600">
              <span>{user.name}</span>
              <button
                onClick={logout}
                className="rounded-md border border-slate-300 px-3 py-1.5 hover:bg-slate-100"
              >
                {t.nav.signOut}
              </button>
            </div>
          )}
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
};
