
import { useApplications } from "../context/ApplicationContext";

export default function Header() {
  const { user } = useApplications();

  return (
    <header className="sticky top-0 z-40 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-5">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-900">
          Job Application Tracker
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Manage your career journey
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
          {user ? user.charAt(0).toUpperCase() : "U"}
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-800">
            {user || "User"}
          </p>
          <p className="text-xs text-slate-500">Welcome back</p>
        </div>
      </div>
    </header>
  );
}
