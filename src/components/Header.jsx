
import { useState, useEffect } from "react";
import { useApplications } from "../context/ApplicationContext";

export default function Header() {
  const { user } = useApplications();

  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <header className={`flex flex-wrap items-center justify-between gap-4 border-b px-6 py-5 ${
      darkMode ? "bg-slate-800 text-white" : "bg-white text-slate-800"
    }`}>
      <h2 className="text-lg font-semibold">
        Job Application Tracker
      </h2>

      <div className="flex items-center gap-4">
        <span className="text-sm">
          Welcome, {user}
        </span>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>
    </header>
  );
}
