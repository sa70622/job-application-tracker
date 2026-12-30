
import { useEffect, useState } from "react";
import { useApplications } from "../context/ApplicationContext";
import JobCard from "../components/JobCard";

export default function ExploreJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saveMessage, setSaveMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const { addApplication, applications } = useApplications();

  useEffect(() => {
    const controller = new AbortController();

    async function fetchJobs() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://remotive.com/api/remote-jobs?category=software-dev&limit=12",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Jobs load nahi ho paayi.");
        }

        const data = await response.json();
        setJobs(data.jobs || []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchJobs();

    return () => controller.abort();
  }, []);

  const handleSave = (job) => {
    const alreadySaved = applications.some(
      (app) =>
        app.company?.trim().toLowerCase() ===
          job.company_name?.trim().toLowerCase() &&
        app.role?.trim().toLowerCase() ===
          job.title?.trim().toLowerCase()
    );

    if (alreadySaved) {
      setMessageType("error");
      setSaveMessage("This job is already saved!");
      return;
    }

    addApplication({
      id: crypto.randomUUID(),
      company: job.company_name,
      role: job.title,
      status: "Applied",
      appliedDate: new Date().toISOString().split("T")[0],
      salary: job.salary || "",
      notes: `Saved from Explore Jobs. Job link: ${job.url}`,
      notesTimeline: [],
    });

    setMessageType("success");
    setSaveMessage("Job successfully saved to tracker!");
  };

  if (loading) {
    return (
      <section className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold text-blue-600">
            OPPORTUNITIES
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Explore Remote Jobs
          </h1>
          <p className="mt-2 text-slate-500">
            Loading available opportunities...
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 h-12 w-12 rounded-xl bg-slate-200" />
              <div className="mb-4 h-5 w-3/4 rounded bg-slate-200" />
              <div className="mb-3 h-4 w-1/2 rounded bg-slate-200" />
              <div className="mb-3 h-4 w-2/3 rounded bg-slate-200" />
              <div className="mb-6 h-4 w-1/3 rounded bg-slate-200" />

              <div className="flex gap-3">
                <div className="h-10 w-32 rounded-lg bg-slate-200" />
                <div className="h-10 w-24 rounded-lg bg-slate-200" />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="rounded-2xl border border-red-200 bg-white p-8 text-center">
        <div className="mb-3 text-4xl">⚠️</div>
        <h2 className="text-xl font-bold text-slate-900">
          Unable to load jobs
        </h2>
        <p className="mt-2 text-sm text-red-600">{error}</p>

        <button
          onClick={() => window.location.reload()}
          className="mt-5 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Try Again
        </button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl">
      <div className="mb-8">
        <p className="mb-2 text-sm font-semibold text-blue-600">
          OPPORTUNITIES
        </p>

        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Explore Remote Jobs
        </h1>

        <p className="mt-2 text-slate-500">
          Find remote software development opportunities.
        </p>
      </div>

      {saveMessage && (
        <div
          className={`mb-6 flex items-center justify-between rounded-xl border p-4 ${
            messageType === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
          role="status"
        >
          <span className="text-sm font-semibold">
            {messageType === "success" ? "✓ " : "⚠ "}
            {saveMessage}
          </span>

          <button
            onClick={() => setSaveMessage("")}
            className="ml-3 font-bold"
            aria-label="Close notification"
          >
            ✕
          </button>
        </div>
      )}

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-slate-800">
          Available Opportunities
        </h2>

        <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600">
          {jobs.length} Jobs Found
        </span>
      </div>

      {jobs.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <div className="mb-3 text-4xl">🔍</div>
          <h2 className="font-bold text-slate-800">No jobs found</h2>
          <p className="mt-2 text-sm text-slate-500">
            Please check again later for new opportunities.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {jobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              onSave={handleSave}
            />
          ))}
        </div>
      )}
    </section>
  );
}
