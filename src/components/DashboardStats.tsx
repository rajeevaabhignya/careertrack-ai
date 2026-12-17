import type { JobApplication, ApplicationStatus, WorkMode } from "../types/application";
import {
    BriefcaseBusiness,
    Send,
    CalendarDays,
    Trophy
} from "lucide-react";
import WorkModeChart from "./WorkModeChart";

interface DashboardStatsProps {
    jobs: JobApplication[];
}

function DashboardStats({ jobs }: DashboardStatsProps) {

    const totalApplications = jobs.length;
    const statusStats = jobs.reduce<Record<ApplicationStatus, number>>((acc, job) => {
        acc[job.status] += 1;
        return acc;
    },
        {
            Saved: 0,
            Applied: 0,
            Interview: 0,
            Offer: 0,
            Rejected: 0
        }
    );
    const workModeStats = jobs.reduce<Record<WorkMode, number>>((acc, job) => {
        acc[job.workMode] += 1;
        return acc;
    },
        {
            Remote: 0,
            Hybrid: 0,
            "On-site": 0
        }
    );
    const avgInterview = totalApplications === 0 ? 0 : (statusStats.Interview / totalApplications) * 100;
    const summaryCards = [
        {
            label: "Total Applications",
            value: totalApplications,
            theme: "purple",
            icon: BriefcaseBusiness
        },
        {
            label: "Applied",
            value: statusStats.Applied,
            theme: "orange",
            icon: Send
        },
        {
            label: "Interviews",
            value: statusStats.Interview,
            theme: "blue",
            icon: CalendarDays
        },
        {
            label: "Offers Received",
            value: statusStats.Offer,
            theme: "green",
            icon: Trophy
        }
    ];

    const pipelineStatuses: ApplicationStatus[] = [
        "Saved",
        "Applied",
        "Interview",
        "Offer",
        "Rejected"
    ];

    return (
        <section className="dashboard">

            <div className="stats-grid">

                {summaryCards.map(card => (
                    <article
                        key={card.label}
                        className={`stat-card stat-${card.theme}`}
                    >
                        <div className="stat-header">
                            <span className="stat-label">
                                {card.label}
                            </span>

                            <card.icon size={22} aria-hidden="true" />
                        </div>

                        <strong className="stat-value">
                            {card.value}
                        </strong>
                    </article>
                ))}

            </div>

            <div className="analytics-grid">

                <article className="analytics-card">

                    <h3>Application Pipeline</h3>
                    <p className="muted">Current application stages</p>

                    <div className="pipeline">

                        {pipelineStatuses.map(status => (
                            <div className="pipeline-row" key={status}>

                                <span>{status}</span>

                                <div className="progress-track" aria-hidden="true">

                                    <div
                                        className={`progress-fill fill-${status.toLowerCase()}`}
                                        style={{
                                            width: `${totalApplications === 0
                                                ? 0
                                                : statusStats[status] / totalApplications * 100}%`
                                        }}
                                    />

                                </div>

                                <strong>{statusStats[status]}</strong>

                            </div>
                        ))}

                    </div>

                </article>

                <article className="analytics-card">

                    <h3>Work Mode</h3>
                    <p className="muted">Distribution of tracked applications</p>

                    <div className="mode-list">
                        <WorkModeChart workModeStats={workModeStats} />
                    </div>

                    <div className="interview-summary">
                        <span>In Interview Stage</span>
                        <strong>{avgInterview.toFixed(2)}%</strong>
                    </div>

                </article>

            </div>

        </section>
    );

}

export default DashboardStats;