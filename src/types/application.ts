import type { LucideIcon } from "lucide-react";

export type ApplicationStatus =
  | "Saved"
  | "Applied"
  | "Interview"
  | "Offer"
  | "Rejected";

export type WorkMode =
  | "Remote"
  | "Hybrid"
  | "On-site";

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  location: string;
  workMode: WorkMode;
  status: ApplicationStatus;
  salary?: number | undefined;
  appliedDate?: string;
  jobUrl?: string;
  notes?: string;
  iconLocation: LucideIcon;
  iconWorkMode: LucideIcon;
  iconDate: LucideIcon;

}
