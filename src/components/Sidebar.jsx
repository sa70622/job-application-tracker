
import { NavLink, useNavigate } from "react-router-dom";
import { useApplications } from "../context/ApplicationContext";

export default function Sidebar() {
  const { setUser } = useApplications();
  const navigate = useNavigate();

  const links = [
    { name: "Dashboard", path: "/", icon: "▦" },
    { name: "Applications", path: "/applications", icon: "▤" },
    { name: "Add Application", path: "/add-application", icon: "+" },
    { name: "Explore Jobs", path: "/explore-jobs", icon: "⌕" },
  ];

  const handleLogout = () => {
    setUser("");
    navigate("/login");
  };

  return (
    <aside className="w-full border-b border-slate-200 bg-white p-5 md:min-h-screen md:w-64 md:border-b-0 md:border-r">
      <h1 className="mb-2 text-2xl font-extrabold tracking-tight text-slate-900">
        Job<span className="text-blue-600">Tracker.</span>
      </h1>

      <p className="mb-9 text-xs text-slate-400">
        YOUR CAREER WORKSPACE
      </p>

      <p className="mb-3 px-3 text-xs font-bold uppercase tracking-wider text-slate-400">
        Menu
      </p>

      <nav className="flex flex-wrap gap-2 md:flex-col">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                isActive
                  ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                  : "text-slate-600 hover:bg-slate-100 hover:text-blue-600"
              }`
            }
          >
            <span className="text-lg">{link.icon}</span>
            {link.name}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={handleLogout}
        className="mt-8 w-full rounded-xl border border-red-200 px-4 py-3 text-left text-sm font-semibold text-red-600 transition hover:bg-red-50"
      >
        ↪ Logout
      </button>
    </aside>
  );
}
