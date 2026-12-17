import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import type { WorkMode } from "../types/application";

interface WorkModeChartProps {
  workModeStats: Record<WorkMode, number>;
}

function WorkModeChart({
  workModeStats
}: WorkModeChartProps) {

  const chartData = [
    {
      name: "Remote",
      value: workModeStats.Remote,
      fill: "#6366f1"
    },
    {
      name: "Hybrid",
      value: workModeStats.Hybrid,
      fill: "#14b8a6"
    },
    {
      name: "On-site",
      value: workModeStats["On-site"],
      fill: "#f59e0b"
    }
  ];

  const hasData = chartData.some(
    item => item.value > 0
  );

  return (
    <div className="work-mode-chart">

      {hasData ? (
        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                innerRadius="55%"
                outerRadius="85%"
                paddingAngle={3}
                isAnimationActive={false}
              />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <p>No applications available</p>
      )}

      <div className="mode-list">
        {chartData.map(item => (
          <div key={item.name}>
            <span className="legend-label">
              <span
                className="legend-dot"
                style={{ backgroundColor: item.fill }}
                aria-hidden="true"
              />
              {item.name}
            </span>

            <strong>{item.value}</strong>
          </div>
        ))}
      </div>

    </div>
  );
}

export default WorkModeChart;