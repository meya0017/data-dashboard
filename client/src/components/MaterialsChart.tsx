import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { fetchMaterials, type MaterialPoint } from "../api";

// Materials bar chart (like "Income Overview" in the sample)
function MaterialsChart() {
  const [data, setData] = useState<MaterialPoint[]>([]);
  const [total, setTotal] = useState(0);
  const [title, setTitle] = useState("This Week Statistics");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMaterials()
      .then((res) => {
        setData(res.data);
        setTotal(res.total);
        setTitle(res.title);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Failed to load");
      });
  }, []);

  return (
    <section className="chart-card chart-side">
      <h2 className="chart-title">Materials Used</h2>
      <p className="chart-subtitle">{title}</p>
      <p className="chart-total">{total.toLocaleString()}</p>

      {error && <p className="error-text">{error}</p>}

      <div className="chart-body">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data}>
            <XAxis dataKey="day" tick={{ fontSize: 12 }} />
            <Tooltip />
            <Bar dataKey="amount" fill="#76ddfb" radius={[4, 4, 0, 0]} name="Amount" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default MaterialsChart;
