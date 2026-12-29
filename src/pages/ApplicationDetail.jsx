
import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useApplications } from "../context/ApplicationContext";
import StatusBadge from "../components/StatusBadge";

export default function ApplicationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { applications, updateApplication, deleteApplication } =
    useApplications();

  const [note, setNote] = useState("");

  const application = applications.find(
    (app) => app.id === id
  );

  if (!application) {
    return (
      <div className="rounded-xl bg-white p-8 text-center dark:bg-slate-800">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Application Not Found
        </h2>

        <Link
          to="/applications"
          className="mt-4 inline-block text-blue-600"
        >
          Back to Applications
        </Link>
      </div>
    );
  }

  const handleAddNote = (e) => {
    e.preventDefault();

    if (!note.trim()) return;

    const newNote = {
      id: crypto.randomUUID(),
      text: note.trim(),
      date: new Date().toLocaleDateString(),
    };

    updateApplication(id, {
      notesTimeline: [
        ...(application.notesTimeline || []),
        newNote,
      ],
    });

    setNote("");
  };

  const handleDeleteNote = (noteId) => {
    if (window.confirm("Delete this note?")) {
      updateApplication(id, {
        notesTimeline: (application.notesTimeline || []).filter(
          (item) => item.id !== noteId
        ),
      });
    }
  };

  const handleDelete = () => {
    if (window.confirm("Delete this application?")) {
      deleteApplication(id);
      navigate("/applications");
    }
  };

  return (
    <div className="mx-auto max-w-4xl">
      <Link
        to="/applications"
        className="mb-6 inline-block text-blue-600 hover:underline"
      >
        ← Back to Applications
      </Link>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              {application.company}
            </h1>

            <p className="mt-2 text-lg text-slate-600 dark:text-slate-300">
              {application.role}
            </p>
          </div>

          <StatusBadge status={application.status} />
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Applied Date
            </p>
            <p className="mt-1 font-semibold text-slate-900 dark:text-white">
              {application.appliedDate}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Salary Range
            </p>
            <p className="mt-1 font-semibold text-slate-900 dark:text-white">
              {application.salary || "Not specified"}
            </p>
          </div>

          {application.interviewDate && (
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Interview Date
              </p>
              <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                {application.interviewDate}
              </p>
            </div>
          )}
        </div>

        <div className="mt-6 border-t border-slate-200 pt-6 dark:border-slate-700">
          <h2 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">
            Application Notes
          </h2>

          <p className="text-slate-600 dark:text-slate-300">
            {application.notes || "No notes added."}
          </p>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-700">
          <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">
            Notes Timeline
          </h2>

          <form
            onSubmit={handleAddNote}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Write a new update..."
              className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            />

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
            >
              Add Note
            </button>
          </form>

          <div className="mt-6 space-y-4">
            {(application.notesTimeline || []).length === 0 ? (
              <p className="text-slate-500 dark:text-slate-400">
                No timeline updates yet.
              </p>
            ) : (
              application.notesTimeline.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-start justify-between gap-3 rounded-lg bg-slate-50 p-4 dark:bg-slate-700"
                >
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">
                      {item.text}
                    </p>

                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                      {item.date}
                    </p>
                  </div>

                  <button
                    onClick={() => handleDeleteNote(item.id)}
                    className="text-sm font-medium text-red-600 hover:underline"
                  >
                    Delete Note
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={() => navigate(`/applications/${id}/edit`)}
            className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
          >
            Edit Application
          </button>

          <button
            onClick={handleDelete}
            className="rounded-lg bg-red-100 px-5 py-3 text-red-600 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400"
          >
            Delete Application
          </button>
        </div>
      </div>
    </div>
  );
}
