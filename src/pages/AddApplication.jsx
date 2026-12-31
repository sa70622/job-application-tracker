
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApplications } from "../context/ApplicationContext";
import FormField from "../components/FormField";

export default function AddApplication() {
  const { addApplication, applications } = useApplications();
  const navigate = useNavigate();

  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    company: "",
    role: "",
    status: "Applied",
    appliedDate: new Date().toISOString().split("T")[0],
    interviewDate: "",
    salary: "",
    notes: "",
  });

  const today = new Date().toISOString().split("T")[0];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const company = formData.company.trim();
    const role = formData.role.trim();

    if (!company || !role) {
      setError("Company name and job role are required!");
      return;
    }

    if (formData.appliedDate > today) {
      setError("Applied date cannot be in the future!");
      return;
    }

    if (
      formData.interviewDate &&
      formData.interviewDate < formData.appliedDate
    ) {
      setError("Interview date cannot be before applied date!");
      return;
    }

    if (
      formData.salary.trim() &&
      !/^[0-9]+(\s*-\s*[0-9]+)?\s*(LPA|lpa|K|k)?$/.test(
        formData.salary.trim()
      )
    ) {
      setError("Enter a valid salary, e.g. 4-6 LPA or 50000!");
      return;
    }

    const alreadyExists = applications.some(
      (app) =>
        app.company.trim().toLowerCase() === company.toLowerCase() &&
        app.role.trim().toLowerCase() === role.toLowerCase()
    );

    if (alreadyExists) {
      setError("This company and job role are already added!");
      return;
    }

    addApplication({
      ...formData,
      company,
      role,
      salary: formData.salary.trim(),
      id: crypto.randomUUID(),
      notesTimeline: [],
    });

    navigate("/applications");
  };

  return (
    <section className="mx-auto max-w-3xl">
      <div className="mb-8">
        <p className="mb-2 text-sm font-semibold text-blue-600">
          APPLICATION MANAGEMENT
        </p>

        <h1 className="text-3xl font-extrabold text-slate-900">
          Add New Application
        </h1>

        <p className="mt-2 text-slate-500">
          Keep your job search organized by adding a new application.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
      >
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        <div className="grid gap-5 md:grid-cols-2">
          <FormField
            label="Company Name"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="e.g. Google"
            required
          />

          <FormField
            label="Job Role"
            name="role"
            value={formData.role}
            onChange={handleChange}
            placeholder="e.g. React Developer"
            required
          />

          <FormField
            label="Applied Date"
            name="appliedDate"
            type="date"
            value={formData.appliedDate}
            onChange={handleChange}
            required
          />

          <FormField
            label="Interview Date (Optional)"
            name="interviewDate"
            type="date"
            value={formData.interviewDate}
            onChange={handleChange}
          />

          <FormField
            label="Salary Range"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            placeholder="e.g. 4-6 LPA"
          />

          <div>
            <label className="mb-2 block font-medium text-slate-700">
              Application Status
            </label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-slate-800 outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
            >
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        <FormField
          label="Notes"
          name="notes"
          type="textarea"
          value={formData.notes}
          onChange={handleChange}
          placeholder="Write some details about this application..."
          rows={5}
        />

        <div className="flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-5">
          <button
            type="button"
            onClick={() => navigate("/applications")}
            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Save Application
          </button>
        </div>
      </form>
    </section>
  );
}
