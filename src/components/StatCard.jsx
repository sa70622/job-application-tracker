
export default function StatCard({ title, value }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
        {title}
      </p>

      <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
        {value}
      </h2>
    </div>
  );
}
