
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApplications } from "../context/ApplicationContext";
import FormField from "../components/FormField";

export default function AddApplication() {
  const { addApplication } = useApplications();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    company: "",
    role: "",
    status: "Applied",
    appliedDate: new Date().toISOString().split("T")[0],
    interviewDate: "",
    salary: "",
    notes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newApplication = {
      ...formData,
      id: crypto.randomUUID(),
      notesTimeline: [],
    };

    addApplication(newApplication);
    navigate("/applications");
  };

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-2 text-3xl font-bold text-slate-900 dark:text-white">
        Add Application
      </h1>

      <p className="mb-8 text-slate-500 dark:text-slate-400">
        Enter the details of your job application.
      </p>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800"
      >
        <FormField
          label="Company Name"
          name="company"
          value={formData.company}
          onChange={handleChange}
          placeholder="Enter company name"
          required
        />

        <FormField
          label="Job Role"
          name="role"
          value={formData.role}
          onChange={handleChange}
          placeholder="Frontend Developer"
          required
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block font-medium text-slate-700 dark:text-slate-200">
              Status
            </label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            >
              <option>Applied</option>
              <option>Interview</option>
              <option>Offer</option>
              <option>Rejected</option>
            </select>
          </div>

          <FormField
            label="Applied Date"
            name="appliedDate"
            type="date"
            value={formData.appliedDate}
            onChange={handleChange}
            required
          />
        </div>

        <FormField
          label="Interview Date"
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
          placeholder="e.g. 3 LPA - 5 LPA"
        />

        <FormField
          label="Notes"
          name="notes"
          type="textarea"
          value={formData.notes}
          onChange={handleChange}
          placeholder="Add application notes..."
          rows={4}
        />

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Save Application
          </button>

          <button
            type="button"
            onClick={() => navigate("/applications")}
            className="rounded-lg border border-slate-300 px-6 py-3 text-slate-700 dark:border-slate-600 dark:text-white"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
