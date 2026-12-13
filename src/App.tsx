import { useState } from "react";
import './App.css';
import type { ApplicationStatus, JobApplication } from './types/application';
import JobCard from "./components/JobCard";
import { mockApplications } from "./data/mockApplications";
import DashboardStats from "./components/DashboardStats";



function App() {
  const projectName: string = "CareerTrack AI";
  const description: string = "Your intelligent job application tracker";
  const version: number = 1.0;
  const [jobs, setJobs] = useState<JobApplication[]>(mockApplications);

  function updateStatus(
    id: string,
    newStatus: ApplicationStatus
  ) {
    setJobs(previousJobs =>
      previousJobs.map(job =>
        job.id === id ? { ...job, status: newStatus } : job)
    );
  }

  function updateSalary(id: string, newSalary: number | undefined) {
    setJobs(previousJobs =>
      previousJobs.map(job =>
        job.id === id ? { ...job, salary: newSalary } : job)
    );
  }


  return (
    <main>
      <h1>{projectName}</h1>
      <p>{description}</p>
      <p>Version: {version.toFixed(1)}</p>
      <section>
          <DashboardStats jobs={jobs} />
      </section>
      {jobs.map(job => (
        <JobCard
          key={job.id}
          job={job}
          onStatusChange={status =>
            updateStatus(job.id, status)
          }
          onSalaryChange={salary =>
            updateSalary(job.id, salary)
          }
        />
      ))}
      <br />
    </main>
  );
}

export default App;