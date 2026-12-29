
export default function EmptyState({ title, message }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-800">
      <div className="mb-4 text-4xl">📂</div>

      <h2 className="text-xl font-semibold text-slate-800 dark:text-white">
        {title}
      </h2>

      <p className="mt-2 text-slate-500 dark:text-slate-400">
        {message}
      </p>
    </div>
  );
}
