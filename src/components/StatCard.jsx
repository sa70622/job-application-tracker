
export default function StatCard({ title, value, icon }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-500">
          {title}
        </p>

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl transition group-hover:bg-blue-600">
          <span className="group-hover:brightness-0 group-hover:invert">
            {icon}
          </span>
        </div>
      </div>

      <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
        {value}
      </h2>

      <p className="mt-3 text-xs font-medium text-slate-400">
        Your application overview
      </p>
    </div>
  );
}
