
export default function StatusBadge({ status }) {
  const statusStyles = {
    Applied: "bg-blue-50 text-blue-700 ring-blue-200",
    Interview: "bg-amber-50 text-amber-700 ring-amber-200",
    Offer: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    Rejected: "bg-red-50 text-red-700 ring-red-200",
  };

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ring-1 ring-inset ${
        statusStyles[status] || "bg-slate-100 text-slate-600 ring-slate-200"
      }`}
    >
      <span className="h-2 w-2 rounded-full bg-current" />
      {status}
    </span>
  );
}
