
import { NavLink, useNavigate } from "react-router-dom";
import { useApplications } from "../context/ApplicationContext";

export default function Sidebar() {
  const { setUser } = useApplications();
  const navigate = useNavigate();

  const links = [
    { name: "Dashboard", path: "/" },
    { name: "Applications", path: "/applications" },
    { name: "Add Application", path: "/add-application" },
    { name: "Explore Jobs", path: "/explore-jobs" },
  ];

  const handleLogout = () => {
    setUser("");
    navigate("/login");
  };

  return (
    <aside className="w-full bg-slate-900 p-5 text-white md:min-h-screen md:w-64">
      <h1 className="mb-8 text-2xl font-bold">
        JobTracker
      </h1>

      <nav className="flex flex-wrap gap-2 md:flex-col">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === "/"}
            className={({ isActive }) =>
              `rounded-lg px-4 py-3 transition ${
                isActive
                  ? "bg-blue-600"
                  : "text-slate-300 hover:bg-slate-700 hover:text-white"
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={handleLogout}
        className="mt-6 w-full rounded-lg bg-red-600 px-4 py-3 font-medium text-white hover:bg-red-700"
      >
        Logout
      </button>
    </aside>
  );
}
