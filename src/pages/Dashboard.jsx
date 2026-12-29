
import { useApplications } from "../context/ApplicationContext";
import StatCard from "../components/StatCard";

export default function Dashboard() {
  const { applications } = useApplications();

  const total = applications.length;

  const applied = applications.filter(
    (app) => app.status === "Applied"
  ).length;

  const interview = applications.filter(
    (app) => app.status === "Interview"
  ).length;

  const offers = applications.filter(
    (app) => app.status === "Offer"
  ).length;

  const rejected = applications.filter(
    (app) => app.status === "Rejected"
  ).length;

  const responded = interview + offers + rejected;

  const responseRate =
    total === 0 ? 0 : Math.round((responded / total) * 100);

  const today = new Date().toISOString().split("T")[0];

  const upcomingInterviews = applications.filter(
    (app) =>
      app.status === "Interview" &&
      app.interviewDate &&
      app.interviewDate >= today
  );

  const stats = [
    { title: "Total Applications", value: total },
    { title: "Applied", value: applied },
    { title: "Interviews", value: interview },
    { title: "Offers", value: offers },
    { title: "Rejected", value: rejected },
    { title: "Response Rate", value: `${responseRate}%` },
  ];

  return (
    <div>
      <h1 className="mb-2 text-3xl font-bold text-slate-900 dark:text-white">
        Dashboard
      </h1>

      <p className="mb-8 text-slate-500 dark:text-slate-400">
        Track and manage your job applications.
      </p>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((item) => (
          <StatCard
            key={item.title}
            title={item.title}
            value={item.value}
          />
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <h2 className="mb-5 text-xl font-bold text-slate-900 dark:text-white">
          Upcoming Interviews
        </h2>

        {upcomingInterviews.length === 0 ? (
          <p className="text-slate-500 dark:text-slate-400">
            No upcoming interviews scheduled.
          </p>
        ) : (
          <div className="space-y-4">
            {upcomingInterviews.map((app) => (
              <div
                key={app.id}
                className="rounded-lg bg-slate-50 p-4 dark:bg-slate-700"
              >
                <h3 className="font-semibold text-slate-800 dark:text-white">
                  {app.company}
                </h3>

                <p className="text-sm text-slate-500 dark:text-slate-300">
                  {app.role}
                </p>

                <p className="mt-2 text-sm text-blue-600 dark:text-blue-400">
                  Interview Date: {app.interviewDate}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
