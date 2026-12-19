
import type { JobApplication } from "../types/application";

export const mockApplications: JobApplication[] = [
  {
    id: "1",
    company: "Siemens",
    role: "React Developer",
    location: "Berlin",
    workMode: "Remote",
    status: "Applied",
    salary: 65000,
    appliedDate: "2026-12-09",
  },
  {
    id: "2",
    company: "Bosch",
    role: "Frontend Developer",
    location: "Stuttgart",
    workMode: "Hybrid",
    status: "Interview",
    salary: 70000,
    appliedDate: "2026-12-10",
  },
  {
    id: "3",
    company: "SAP",
    role: "Full Stack Developer",
    location: "Walldorf",
    workMode: "On-site",
    status: "Saved",
  }
];
