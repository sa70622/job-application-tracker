export default function JobCard({ job, onSave }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">

      <div className="mb-5 flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl font-bold text-blue-600">
          {job.company_name?.charAt(0).toUpperCase() || "J"}
        </div>

        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
          Remote
        </span>
      </div>

      <h2 className="text-lg font-bold text-slate-900">
        {job.title}
      </h2>

      <p className="mt-2 font-semibold text-slate-600">
        {job.company_name}
      </p>

      <div className="mt-4 space-y-2 text-sm text-slate-500">
        <p>📍 {job.candidate_required_location || "Location not specified"}</p>
        <p>💰 {job.salary || "Salary not specified"}</p>
      </div>

      <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
        <button
          onClick={() => onSave(job)}
          className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          + Save to Tracker
        </button>

        <a
          href={job.url}
          target="_blank"
          rel="noreferrer"
          className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          View Job ↗
        </a>
      </div>
    </div>
  );
}