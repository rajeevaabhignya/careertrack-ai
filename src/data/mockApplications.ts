
import type { JobApplication } from "../types/application";
import { MapPin, Laptop, CalendarDays } from "lucide-react";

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
    iconLocation: MapPin,
    iconWorkMode: Laptop,
    iconDate: CalendarDays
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
    iconLocation: MapPin,
    iconWorkMode: Laptop,
    iconDate: CalendarDays
  },
  {
    id: "3",
    company: "SAP",
    role: "Full Stack Developer",
    location: "Walldorf",
    workMode: "On-site",
    status: "Saved",
    iconLocation: MapPin,
    iconWorkMode: Laptop,
    iconDate: CalendarDays
  }
];
