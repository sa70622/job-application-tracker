
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

export default function ApplicationCard({ app, onDelete, onStatusChange }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {app.company}
          </h2>

          <p className="mt-1 text-slate-600 dark:text-slate-300">
            {app.role}
          </p>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Applied: {app.appliedDate}
          </p>

          {app.interviewDate && (
            <p className="mt-1 text-sm text-blue-600 dark:text-blue-400">
              Interview: {app.interviewDate}
            </p>
          )}
        </div>

        <div className="flex flex-col items-start gap-3">
          <StatusBadge status={app.status} />

          <select
            value={app.status}
            onChange={(e) => onStatusChange(app.id, e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
          >
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          to={`/applications/${app.id}`}
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm text-white hover:bg-slate-700"
        >
          View Details
        </Link>

        <Link
          to={`/applications/${app.id}/edit`}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
        >
          Edit
        </Link>

        <button
          onClick={() => onDelete(app.id)}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
