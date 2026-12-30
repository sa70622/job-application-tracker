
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
  const [noteError, setNoteError] = useState("");

  const application = applications.find((app) => app.id === id);

  if (!application) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <h2 className="text-2xl font-bold text-slate-900">
          Application Not Found
        </h2>
        <Link to="/applications" className="mt-4 inline-block text-blue-600">
          Back to Applications
        </Link>
      </div>
    );
  }

  const handleAddNote = (e) => {
    e.preventDefault();

    const newText = note.trim();

    if (!newText) {
      setNoteError("Please enter a note first.");
      return;
    }

    const existingNotes = application.notesTimeline || [];

    const alreadyExists = existingNotes.some(
      (item) => item.text.trim().toLowerCase() === newText.toLowerCase()
    );

    if (alreadyExists) {
      setNoteError("This note has already been added!");
      return;
    }

    const newNote = {
      id: crypto.randomUUID(),
      text: newText,
      date: new Date().toLocaleDateString(),
    };

    updateApplication(id, {
      notesTimeline: [...existingNotes, newNote],
    });

    setNote("");
    setNoteError("");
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

  const details = [
    { label: "Company", value: application.company },
    { label: "Job Role", value: application.role },
    { label: "Applied Date", value: application.appliedDate },
    {
      label: "Interview Date",
      value: application.interviewDate || "Not scheduled",
    },
    {
      label: "Salary Range",
      value: application.salary || "Not specified",
    },
  ];

  return (
    <section className="mx-auto max-w-4xl">
      <Link
        to="/applications"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
      >
        ← Back to Applications
      </Link>

      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-6">
          <div>
            <p className="mb-2 text-sm font-semibold text-blue-600">
              APPLICATION DETAILS
            </p>

            <h1 className="text-3xl font-extrabold text-slate-900">
              {application.company}
            </h1>

            <p className="mt-2 text-slate-500">{application.role}</p>
          </div>

          <StatusBadge status={application.status} />
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {details.map((item) => (
            <div key={item.label} className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                {item.label}
              </p>

              <p className="mt-2 font-semibold text-slate-800">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <h2 className="mb-2 font-bold text-slate-900">
            Additional Notes
          </h2>

          <p className="rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
            {application.notes || "No additional notes available."}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-6">
          <Link
            to={`/applications/${id}/edit`}
            className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Edit Application
          </Link>

          <button
            onClick={handleDelete}
            className="rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-semibold text-red-600 hover:bg-red-100"
          >
            Delete Application
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <h2 className="text-xl font-bold text-slate-900">
          Notes Timeline
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Keep a record of your job application updates.
        </p>

        <form onSubmit={handleAddNote} className="mt-6">
          <textarea
            value={note}
            onChange={(e) => {
              setNote(e.target.value);
              setNoteError("");
            }}
            placeholder="Write an update about this application..."
            rows={3}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-800 outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
          />

          {noteError && (
            <p className="mt-2 text-sm font-medium text-red-600">
              {noteError}
            </p>
          )}

          <button
            type="submit"
            className="mt-3 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            + Add Note
          </button>
        </form>

        <div className="mt-7 space-y-4">
          {(application.notesTimeline || []).length === 0 ? (
            <div className="rounded-xl bg-slate-50 p-6 text-center">
              <p className="text-sm text-slate-500">
                No notes added yet.
              </p>
            </div>
          ) : (
            application.notesTimeline.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-100 bg-slate-50 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-blue-600">
                    {item.date}
                  </span>

                  <button
                    onClick={() => handleDeleteNote(item.id)}
                    className="text-xs font-semibold text-red-600 hover:underline"
                  >
                    Delete Note
                  </button>
                </div>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  {item.text}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
