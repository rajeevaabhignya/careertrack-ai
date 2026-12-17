import { useState } from "react";
import './App.css';
import type { ApplicationStatus, JobApplication } from './types/application';
import JobCard from "./components/JobCard";
import { mockApplications } from "./data/mockApplications";
import DashboardStats from "./components/DashboardStats";
import { LayoutDashboard, BriefcaseBusiness } from "lucide-react";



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
    <div className="app-layout">

      <aside className="sidebar">

        <div className="brand">
          <div className="brand-logo">CT</div>

          <div>
            <h2>{projectName}</h2>
            <span>Career Workspace</span>
          </div>
        </div>

        <nav className="navigation" aria-label="Main navigation">
          <span className="nav-heading">WORKSPACE</span>

          <a href="#dashboard">
            <LayoutDashboard size={18} aria-hidden="true" />
            Overview
          </a>

          <a href="#applications">
            <BriefcaseBusiness size={18} aria-hidden="true" />
            Job Applications
          </a>
        </nav>

        <div className="sidebar-footer">
          <p>CareerTrack AI</p>
          <span>Version {version.toFixed(1)}</span>
        </div>

      </aside>

      <main className="main-content">

        <header className="topbar">
          <span>Workspace / Overview</span>

          <div className="profile-avatar" aria-label="Portfolio author">
            RA
          </div>
        </header>

        <div className="page-heading">
          <span className="eyebrow">CAREER MANAGEMENT</span>
          <h1>Your career dashboard</h1>
          <p>{description}</p>
        </div>

        <div id="dashboard">
          <DashboardStats jobs={jobs} />
        </div>

        <section id="applications" className="applications-section">

          <div className="section-heading">
            <h2>Job Applications</h2>
            <span>{jobs.length} applications</span>
          </div>

          <div className="jobs-grid">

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

          </div>

        </section>

        <footer className="main-footer">
          CareerTrack AI — Personal Portfolio Project
        </footer>

      </main>

    </div>
  );

}

export default App;