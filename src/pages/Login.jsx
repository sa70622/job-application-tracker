
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApplications } from "../context/ApplicationContext";

export default function Login() {
  const [name, setName] = useState("");
  const { setUser } = useApplications();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("Please enter your name");
      return;
    }

    setUser(name.trim());
    navigate("/");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-5 dark:bg-slate-950">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-700 dark:bg-slate-800">
        <h1 className="mb-2 text-3xl font-bold text-slate-900 dark:text-white">
          JobTracker
        </h1>

        <p className="mb-8 text-slate-500 dark:text-slate-400">
          Track your job applications in one place.
        </p>

        <form onSubmit={handleLogin}>
          <label className="mb-2 block font-medium text-slate-700 dark:text-slate-200">
            Your Name
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="mb-5 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
          />

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Login to Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}
