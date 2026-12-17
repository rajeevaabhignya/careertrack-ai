import type {
    JobApplication,
    ApplicationStatus
} from "../types/application";

interface JobCardProps {
    job: JobApplication;
    onStatusChange: (status: ApplicationStatus) => void;
    onSalaryChange: (newSalary: number | undefined) => void;
}

const statusMessages: Record<ApplicationStatus, string> = {
    Saved: "Ready to apply",
    Applied: "Waiting for response",
    Interview: "Prepare for your interview",
    Offer: "Congratulations!",
    Rejected: "Keep applying"
};

function JobCard({ job, onStatusChange, onSalaryChange }: JobCardProps) {

    return (
        <article className="job-card">

            <div className="job-header">

                <div className="company-avatar">
                    {job.company.charAt(0).toUpperCase()}
                </div>

                <div className="job-title">
                    <h3>{job.role}</h3>
                    <p>{job.company}</p>
                </div>

            </div>

            <span className={`status-badge status-${job.status.toLowerCase()}`}>
                {job.status}
            </span>

            <div className="job-meta">            
                <span><job.iconLocation size={10} aria-hidden="true" />{job.location}</span>
                <span><job.iconWorkMode size={10} aria-hidden="true" />{job.workMode}</span>
            </div>

            <div className="job-salary">

                {job.salary?.toLocaleString("de-DE", {
                    style: "currency",
                    currency: "EUR",
                    maximumFractionDigits: 0
                }) ?? "Not disclosed"}

                {job.salary !== undefined && <small> / year</small>}

            </div>

            <p className="job-date">
                <job.iconDate size={10} aria-hidden="true" />Applied: {job.appliedDate ?? "Not applied yet"}
            </p>

            <div className="job-controls">

                <label>
                    Application Status

                    <select
                        value={job.status}
                        onChange={event =>
                            onStatusChange(
                                event.target.value as ApplicationStatus
                            )
                        }
                    >
                        <option value="Saved">Saved</option>
                        <option value="Applied">Applied</option>
                        <option value="Interview">Interview</option>
                        <option value="Offer">Offer</option>
                        <option value="Rejected">Rejected</option>
                    </select>

                </label>

                <label>
                    Annual Salary (€)

                    <input
                        type="number"
                        min={0}
                        value={job.salary ?? ""}
                        placeholder="Not disclosed"
                        onChange={event => {
                            const input = event.currentTarget;

                            if (input.validity.badInput) {
                                return;
                            }

                            if (input.value === "") {
                                onSalaryChange(undefined);
                            } else {
                                const salary = Number(input.value);

                                if (Number.isFinite(salary) && salary >= 0) {
                                    onSalaryChange(salary);
                                }
                            }
                        }}
                    />

                </label>

            </div>

            <p className="status-message">
                {statusMessages[job.status]}
            </p>

        </article>
    );

}

export default JobCard;
