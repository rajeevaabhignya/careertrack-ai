
import { useState } from "react";
import type { FormEvent } from "react";
import type {
  NewJobApplication,
  WorkMode
} from "../types/application";

interface AddApplicationFormProps {
  onAdd: (application: NewJobApplication) => void;
  onCancel: () => void;
}

interface JobFormValues {
  company: string;
  role: string;
  location: string;
  workMode: WorkMode;
  salary: string;
}

const initialForm: JobFormValues = {
  company: "",
  role: "",
  location: "",
  workMode: "Remote",
  salary: ""
};

function AddApplicationForm({
  onAdd,
  onCancel
}: AddApplicationFormProps) {

  const [form, setForm] =
    useState<JobFormValues>(initialForm);

  const [error, setError] = useState("");

  function updateField<K extends keyof JobFormValues>(
    field: K,
    value: JobFormValues[K]
  ) {
    setForm(previousForm => ({
      ...previousForm,
      [field]: value
    }));
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const company = form.company.trim();
    const role = form.role.trim();
    const location = form.location.trim();

    if (!company || !role || !location) {
      setError("Please complete all required fields.");
      return;
    }

    const salary = form.salary === ""
      ? undefined
      : Number(form.salary);

    if (
      salary !== undefined &&
      (!Number.isFinite(salary) || salary < 0)
    ) {
      setError("Please enter a valid salary.");
      return;
    }

    const newApplication: NewJobApplication = {
      company,
      role,
      location,
      workMode: form.workMode,
      status: "Saved",
      ...(salary !== undefined ? { salary } : {})
    };

    setError("");
    onAdd(newApplication);
  }

  return (
    <form
      className="application-form"
      onSubmit={handleSubmit}
    >
      <h3>New Job Application</h3>

      <div className="form-grid">

        <label>
          Company *
          <input
            type="text"
            value={form.company}
            placeholder="Company name"
            required
            onChange={event =>
              updateField("company", event.target.value)
            }
          />
        </label>

        <label>
          Job Title *
          <input
            type="text"
            value={form.role}
            placeholder="Frontend Developer"
            required
            onChange={event =>
              updateField("role", event.target.value)
            }
          />
        </label>

        <label>
          Location *
          <input
            type="text"
            value={form.location}
            placeholder="Göttingen"
            required
            onChange={event =>
              updateField("location", event.target.value)
            }
          />
        </label>

        <label>
          Work Mode
          <select
            value={form.workMode}
            onChange={event =>
              updateField(
                "workMode",
                event.target.value as WorkMode
              )
            }
          >
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
          </select>
        </label>

        <label>
          Annual Salary (€)
          <input
            type="number"
            min={0}
            value={form.salary}
            placeholder="Optional"
            onChange={event =>
              updateField("salary", event.target.value)
            }
          />
        </label>

      </div>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <div className="form-actions">
        <button
          type="button"
          className="secondary-button"
          onClick={onCancel}
        >
          Cancel
        </button>

        <button
          type="submit"
          className="primary-button"
        >
          Save Application
        </button>
      </div>
    </form>
  );
}

export default AddApplicationForm;
