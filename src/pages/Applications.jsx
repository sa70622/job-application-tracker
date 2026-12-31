
import { useState } from "react";
import { Link } from "react-router-dom";
import { useApplications } from "../context/ApplicationContext";
import EmptyState from "../components/EmptyState";
import ApplicationCard from "../components/ApplicationCard";
import ConfirmModal from "../components/ConfirmModal";

export default function Applications() {
  const { applications, deleteApplication, updateApplication } =
    useApplications();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("newest");
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
   const searchTerm = search.trim().toLowerCase();
  const filteredApplications = applications
    .filter(
      (app) =>
        app.company.toLowerCase().includes(search.toLowerCase()) ||
        app.role.toLowerCase().includes(search.toLowerCase())
    )
    .filter((app) => filter === "All" || app.status === filter)
    .sort((a, b) =>
      sort === "newest"
        ? new Date(b.appliedDate) - new Date(a.appliedDate)
        : new Date(a.appliedDate) - new Date(b.appliedDate)
    );

  const handleStatusChange = (id, status) => {
    updateApplication(id, { status });
  };

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setShowModal(true);
  };

  const confirmDelete = () => {
    if (selectedId) deleteApplication(selectedId);
    setShowModal(false);
    setSelectedId(null);
  };

  const cancelDelete = () => {
    setShowModal(false);
    setSelectedId(null);
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100";

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-sm font-semibold text-blue-600">
            YOUR CAREER WORKSPACE
          </p>
          <h1 className="text-3xl font-extrabold text-slate-900">
            Applications
          </h1>
          <p className="mt-2 text-slate-500">
            Manage and track all your job applications.
          </p>
        </div>

        <Link
          to="/add-application"
          className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-200 transition hover:bg-blue-700"
        >
          + Add Application
        </Link>
      </div>

      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4">
          <h2 className="font-bold text-slate-900">Find Applications</h2>
          <p className="mt-1 text-sm text-slate-500">
            Search by company or job role, filter and sort your applications.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <input
            type="text"
            placeholder="Search by company or job role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={inputClass}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className={inputClass}
          >
            <option value="All">All Status</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className={inputClass}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>

      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-slate-500">
          Showing{" "}
          <span className="font-bold text-slate-900">
            {filteredApplications.length}
          </span>{" "}
          of {applications.length} applications
        </p>
      </div>

      {filteredApplications.length === 0 ? (
        <EmptyState
          title="No applications found"
          message="Add an application or change your search and filters."
        />
      ) : (
        <div className="space-y-4">
          {filteredApplications.map((app) => (
            <ApplicationCard
              key={app.id}
              app={app}
              onDelete={handleDeleteClick}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}

      <ConfirmModal
        isOpen={showModal}
        title="Delete Application?"
        message="Are you sure you want to delete this application? This action cannot be undone."
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
}
