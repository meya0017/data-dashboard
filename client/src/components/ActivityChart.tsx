import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { fetchActivity, type ActivityPoint } from "../api";

// Site activity area chart (like "Unique Visitor" in the sample)
function ActivityChart() {
  const [range, setRange] = useState<"week" | "month">("week");
  const [data, setData] = useState<ActivityPoint[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchActivity(range)
      .then((res) => setData(res.data))
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Failed to load");
      });
  }, [range]);

  return (
    <section className="chart-card chart-wide">
      <div className="chart-header">
        <h2 className="chart-title">Site Activity</h2>
        <div className="range-toggle">
          <button
            type="button"
            className={range === "month" ? "range-btn active" : "range-btn"}
            onClick={() => setRange("month")}
          >
            Month
          </button>
          <button
            type="button"
            className={range === "week" ? "range-btn active" : "range-btn"}
            onClick={() => setRange("week")}
          >
            Week
          </button>
        </div>
      </div>

      {error && <p className="error-text">{error}</p>}

      <div className="chart-body">
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
            <XAxis dataKey="day" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="visitors"
              stroke="#1890ff"
              fill="#1890ff"
              fillOpacity={0.25}
              name="Site visits"
            />
            <Area
              type="monotone"
              dataKey="workers"
              stroke="#40a9ff"
              fill="#40a9ff"
              fillOpacity={0.35}
              name="Workers"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default ActivityChart;
