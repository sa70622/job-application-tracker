
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useApplications } from "../context/ApplicationContext";
import FormField from "../components/FormField";

export default function EditApplication() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { applications, updateApplication } = useApplications();

  const application = applications.find((app) => app.id === id);

  const [formData, setFormData] = useState(() => ({
    company: application?.company || "",
    role: application?.role || "",
    status: application?.status || "Applied",
    appliedDate: application?.appliedDate || "",
    interviewDate: application?.interviewDate || "",
    salary: application?.salary || "",
    notes: application?.notes || "",
  }));

  if (!application) {
    return (
      <div>
        <p className="mb-4 text-slate-600 dark:text-slate-300">
          Application not found.
        </p>

        <button
          onClick={() => navigate("/applications")}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white"
        >
          Back to Applications
        </button>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateApplication(id, formData);
    navigate(`/applications/${id}`);
  };

  return (
    <section className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold text-slate-900 dark:text-white">
        Edit Application
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800"
      >
        <FormField
          label="Company Name"
          name="company"
          value={formData.company}
          onChange={handleChange}
          required
        />

        <FormField
          label="Job Role"
          name="role"
          value={formData.role}
          onChange={handleChange}
          required
        />

        <div>
          <label className="mb-2 block font-medium text-slate-700 dark:text-slate-200">
            Status
          </label>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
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
        />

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
          placeholder="e.g. 3-5 LPA"
        />

        <FormField
          label="Notes"
          name="notes"
          type="textarea"
          value={formData.notes}
          onChange={handleChange}
          rows={4}
        />

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
          >
            Update Application
          </button>

          <button
            type="button"
            onClick={() => navigate(`/applications/${id}`)}
            className="rounded-lg border border-slate-300 px-5 py-3 text-slate-700 dark:border-slate-600 dark:text-slate-200"
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}
