import type {
    JobApplication,
    ApplicationStatus
} from "../types/application";
import { useId } from "react";

interface JobCardProps {
    job: JobApplication;
    onStatusChange: (status: ApplicationStatus) => void;
    onSalaryChange: (newSalary: number| undefined) => void;
}

const statusMessages: Record<ApplicationStatus, string> = {
  Saved: "Ready to apply",
  Applied: "Waiting for response",
  Interview: "Prepare for your interview",
  Offer: "Congratulations!",
  Rejected: "Keep applying"
};

function JobCard({ job, onStatusChange, onSalaryChange }: JobCardProps) {
    const salaryId = useId();
    return (
        <article>
            <h2>{job.role}</h2>
            <p>Company: {job.company}</p>
            <p>Location: {job.location}</p>
            <p>Work Mode: {job.workMode}</p>
            <p>Status: {job.status}</p>
            <p>Salary: {job.salary?.toLocaleString("de-DE", { style: "currency", currency: "EUR" }) ?? "Not disclosed"}</p>
            <p>Applied Date: {job.appliedDate ?? "Not applied yet"}</p>
            <br/>
            <label>Application Status:
                <select
                    value={job.status}
                    onChange={(event) =>onStatusChange(event.target.value as ApplicationStatus)}>
                    <option value="Saved">Saved</option>
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Rejected</option>
                </select>
                </label>
                <br/>
                <label htmlFor={`salary-${job.id}`}>
                    Annual salary (€):  
                <input id={salaryId} type="number" min={0} value={job.salary ?? ""} 
                onChange={(event) => {
                    const value = event.currentTarget.value;
                    if (event.currentTarget.validity.badInput) {
                        return;
                    }

                    if (value === "") {
                        onSalaryChange(undefined);
                    } else {
                        const salary = Number(value);
                        if (Number.isFinite(salary) && salary >= 0) {
                        onSalaryChange(salary);
                        }
                    }
                    }}/></label>
                    <br/> 
                <p>{statusMessages[job.status]}</p>
                <br/> 
        </article>
    );
}

export default JobCard;
