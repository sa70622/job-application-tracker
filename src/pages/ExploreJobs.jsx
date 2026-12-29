
import { useEffect, useState } from "react";
import { useApplications } from "../context/ApplicationContext";
import JobCard from "../components/JobCard";

export default function ExploreJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
        app.company === job.company_name &&
        app.role === job.title
    );

    if (alreadySaved) {
      alert("Ye job pehle se tracker mein hai.");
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

    alert("Job tracker mein save ho gayi!");
  };

  if (loading) {
    return (
      <section>
        <h1 className="mb-2 text-2xl font-bold text-slate-900 dark:text-white">
          Explore Remote Jobs
        </h1>

        <p className="mb-6 text-slate-500 dark:text-slate-400">
          Loading available opportunities...
        </p>

        <div className="grid gap-5 md:grid-cols-2">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800"
            >
              <div className="mb-4 h-6 w-3/4 rounded bg-slate-200 dark:bg-slate-600" />
              <div className="mb-3 h-4 w-1/2 rounded bg-slate-200 dark:bg-slate-600" />
              <div className="mb-3 h-4 w-2/3 rounded bg-slate-200 dark:bg-slate-600" />
              <div className="mb-6 h-4 w-1/3 rounded bg-slate-200 dark:bg-slate-600" />

              <div className="flex gap-3">
                <div className="h-10 w-32 rounded-lg bg-slate-200 dark:bg-slate-600" />
                <div className="h-10 w-24 rounded-lg bg-slate-200 dark:bg-slate-600" />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <div>
        <p className="mb-3 text-red-600 dark:text-red-400">{error}</p>

        <button
          onClick={() => window.location.reload()}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <section>
      <h1 className="mb-2 text-2xl font-bold text-slate-900 dark:text-white">
        Explore Remote Jobs
      </h1>

      <p className="mb-6 text-slate-500 dark:text-slate-400">
        Find remote software development opportunities.
      </p>

      {jobs.length === 0 ? (
        <p className="text-slate-600 dark:text-slate-300">
          No jobs found.
        </p>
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
