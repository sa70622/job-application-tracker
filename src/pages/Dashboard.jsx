
import { useApplications } from "../context/ApplicationContext";
import StatCard from "../components/StatCard";

export default function Dashboard() {
  const { applications, user } = useApplications();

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
    { title: "Total Applications", value: total, icon: "📁" },
    { title: "Applied", value: applied, icon: "📨" },
    { title: "Interviews", value: interview, icon: "🤝" },
    { title: "Offers", value: offers, icon: "🎉" },
    { title: "Rejected", value: rejected, icon: "📌" },
    { title: "Response Rate", value: `${responseRate}%`, icon: "📊" },
  ];

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8">
        <p className="mb-2 text-sm font-semibold text-blue-600">
          OVERVIEW
        </p>

        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Welcome back, {user}!
        </h1>

        <p className="mt-2 text-slate-500">
          Here's what's happening with your job applications.
        </p>
      </div>

      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900">
          Application Statistics
        </h2>

        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
          All Time
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((item) => (
          <StatCard
            key={item.title}
            title={item.title}
            value={item.value}
            icon={item.icon}
          />
        ))}
      </div>

      <div className="mt-9 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-900">
            Upcoming Interviews
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Keep track of your upcoming interview schedules.
          </p>
        </div>

        {upcomingInterviews.length === 0 ? (
          <div className="rounded-xl bg-slate-50 p-8 text-center">
            <div className="mb-3 text-3xl">📅</div>
            <h3 className="font-semibold text-slate-700">
              No upcoming interviews
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Your scheduled interviews will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {upcomingInterviews.map((app) => (
              <div
                key={app.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4"
              >
                <div>
                  <h3 className="font-bold text-slate-800">
                    {app.company}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {app.role}
                  </p>
                </div>

                <span className="rounded-lg bg-blue-100 px-3 py-2 text-sm font-semibold text-blue-700">
                  {app.interviewDate}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
