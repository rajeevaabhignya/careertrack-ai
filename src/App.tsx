import { useState } from "react";
import './App.css';
import type { ApplicationStatus, JobApplication } from './types/application';
import JobCard from "./components/JobCard";
import { mockApplications } from "./data/mockApplications";
import DashboardStats from "./components/DashboardStats";
import { LayoutDashboard, BriefcaseBusiness, Plus } from "lucide-react";
import ConfirmDialog from "./components/ConfirmDialog";
import AddApplicationForm from "./components/AddApplicationForm";
import type { NewJobApplication } from "./types/application";


function App() {
  const projectName: string = "CareerTrack AI";
  const description: string = "Your intelligent job application tracker";
  const version: number = 1.0;
  const [jobs, setJobs] = useState<JobApplication[]>(mockApplications);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const jobToDelete = jobs.find(job => job.id === deleteId);
  const [showForm, setShowForm] = useState(false);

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

  function deleteApplication(id: string) {
    setJobs(previousJobs => previousJobs.filter(job => job.id !== id));
    setDeleteId(null);
  }

  function addApplication(application: NewJobApplication) {
    const newJob: JobApplication = {
      ...application,
      id: crypto.randomUUID()
    };

    setJobs(previousJobs => [
      ...previousJobs,
      newJob
    ]);

    setShowForm(false);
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

            <div className="section-actions">
              <span>{jobs.length} applications</span>

              <button
                type="button"
                className="primary-button"
                onClick={() => setShowForm(true)}
                aria-expanded={showForm}
                disabled={showForm}>
                <Plus size={18} aria-hidden="true" />
                Add Application
              </button>
            </div>
          </div>
          {showForm && (
            <AddApplicationForm
              onAdd={addApplication}
              onCancel={() => setShowForm(false)}
            />
          )}
          <div className="jobs-grid">

            {jobs.map(job => (
              <JobCard
                key={job.id}
                job={job}
                onStatusChange={status => updateStatus(job.id, status)}
                onSalaryChange={salary => updateSalary(job.id, salary)}
                onDelete={() => setDeleteId(job.id)}
              />
            ))}

          </div>
          {jobs.length === 0 && (
            <div className="empty-state">
              <BriefcaseBusiness
                size={40}
                aria-hidden="true"
              />

              <h3>No applications yet</h3>

              <p>Add your first job application to get started.</p>
            </div>
          )}

        </section>

        <footer className="main-footer">
          CareerTrack AI — Personal Portfolio Project
        </footer>

      </main>
      {jobToDelete && (
        <ConfirmDialog
          title="Delete application?"
          description={`Are you sure you want to delete your application at ${jobToDelete.company}? This action cannot be undone.`}
          confirmLabel="Delete Application"
          onConfirm={() => deleteApplication(jobToDelete.id)}
          onCancel={() => setDeleteId(null)}
        />
      )}

    </div>
  );

}

export default App;