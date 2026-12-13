import type { JobApplication, ApplicationStatus, WorkMode } from "../types/application";

interface DashboardStatsProps {
    jobs: JobApplication[];
}

function DashboardStats({ jobs }: DashboardStatsProps) {

    const totalApplications = jobs.length;
    const statusStats = jobs.reduce<Record<ApplicationStatus, number>>( (acc, job) => 
        { 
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
    const workModeStats = jobs.reduce<Record<WorkMode, number>>((acc, job) => 
        {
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

    return (
        <section>
            <h2>Dashboard Overview</h2>

                <p>Total Applications: {totalApplications}</p>
                <p>Applied: {statusStats.Applied}</p>
                <p>Interviews: {statusStats.Interview}</p>
                <p>Offers: {statusStats.Offer}</p>
                <p>Rejected: {statusStats.Rejected}</p>
                <p>Saved: {statusStats.Saved}</p>
                <p>Remote Jobs: {workModeStats.Remote}</p>
                <p>Hybrid Jobs: {workModeStats.Hybrid}</p>
                <p>On-Site Jobs: {workModeStats["On-site"]}</p>
                <p>Interview Percentage: {avgInterview.toFixed(2)}%</p>

        </section>
    );
}

export default DashboardStats;