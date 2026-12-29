
export default function JobCard({ job, onSave }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <h2 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">
        {job.title}
      </h2>

      <p className="text-slate-600 dark:text-slate-300">
        {job.company_name}
      </p>

      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
        Location: {job.candidate_required_location || "Not specified"}
      </p>

      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Salary: {job.salary || "Not specified"}
      </p>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          onClick={() => onSave(job)}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Save to Tracker
        </button>

        <a
          href={job.url}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          View Job
        </a>
      </div>
    </div>
  );
}
