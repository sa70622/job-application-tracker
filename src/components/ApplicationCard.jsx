
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

export default function ApplicationCard({ app, onDelete, onStatusChange }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:border-blue-200 hover:shadow-lg">
      <div className="flex flex-wrap items-start justify-between gap-5">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-lg font-bold text-blue-600">
            {app.company?.charAt(0).toUpperCase() || "C"}
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {app.company}
            </h2>

            <p className="mt-1 text-sm font-medium text-slate-600">
              {app.role}
            </p>

            <p className="mt-2 text-xs text-slate-400">
              Applied on: {app.appliedDate}
            </p>

            {app.interviewDate && (
              <p className="mt-1 text-xs font-medium text-blue-600">
                Interview: {app.interviewDate}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col items-start gap-3">
          <StatusBadge status={app.status} />

          <select
            value={app.status}
            onChange={(e) => onStatusChange(app.id, e.target.value)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 outline-none focus:border-blue-500"
          >
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
        <Link
          to={`/applications/${app.id}`}
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          View Details
        </Link>

        <Link
          to={`/applications/${app.id}/edit`}
          className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
        >
          Edit
        </Link>

        <button
          onClick={() => onDelete(app.id)}
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
