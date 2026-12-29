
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

  const filteredApplications = applications
    .filter((app) =>
      app.company.toLowerCase().includes(search.toLowerCase())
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
    if (selectedId) {
      deleteApplication(selectedId);
    }

    setShowModal(false);
    setSelectedId(null);
  };

  const cancelDelete = () => {
    setShowModal(false);
    setSelectedId(null);
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Applications
          </h1>

          <p className="mt-2 text-slate-500 dark:text-slate-400">
            Manage all your job applications.
          </p>
        </div>

        <Link
          to="/add-application"
          className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
        >
          + Add Application
        </Link>
      </div>

      <div className="mb-6 grid gap-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800 md:grid-cols-3">
        <input
          type="text"
          placeholder="Search by company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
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
          className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
        Showing {filteredApplications.length} of {applications.length} applications
      </p>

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
