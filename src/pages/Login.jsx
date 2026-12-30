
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
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-5">

      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60">

        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-3xl text-white shadow-lg shadow-blue-200">
            💼
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Job<span className="text-blue-600">Tracker.</span>
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your career journey in one place.
          </p>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-900">
            Welcome Back!
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Enter your name to continue to your dashboard.
          </p>
        </div>

        <form onSubmit={handleLogin}>
          <label
            htmlFor="name"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Your Name
          </label>

          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            required
            className="mb-5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
          />

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white shadow-md shadow-blue-200 transition hover:bg-blue-700"
          >
            Login to Dashboard →
          </button>
        </form>

        <p className="mt-7 text-center text-xs text-slate-400">
          Your personal job application workspace.
        </p>

      </div>
    </div>
  );
}
