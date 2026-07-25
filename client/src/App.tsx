import { useCallback, useEffect, useState } from "react";
import Header from "./components/Header";
import StatCard from "./components/StatCard";
import ActivityChart from "./components/ActivityChart";
import MaterialsChart from "./components/MaterialsChart";
import { fetchStats, type Stats } from "./api";

function App() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  const loadStats = useCallback(() => {
    setLoading(true);
    setError("");
    fetchStats()
      .then(setStats)
      .catch((err) => {
        setError(
          err instanceof Error
            ? err.message
            : "Could not reach the server. Is the backend running?"
        );
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats, reloadKey]);

  function handleRefresh() {
    // Simple refresh — reload stats + remount charts
    setReloadKey((k) => k + 1);
  }

  return (
    <div>
      <Header onRefresh={handleRefresh} />

      <main className="page">
        <div className="page-heading">
          <div>
            <p className="page-eyebrow">Construction sites</p>
            <h1 className="page-title">Dashboard</h1>
            <p className="page-subtitle">
              Overview of active sites, workers, tasks, and materials
            </p>
          </div>
          <span className="page-badge">Live data</span>
        </div>

        {loading && <p className="status-text">Loading stats...</p>}
        {error && <p className="status-text error-text">{error}</p>}

        {stats && (
          <section className="stats-grid">
            <StatCard
              title="Active Sites"
              value={stats.activeSites.toLocaleString()}
              percent="12.5%"
              accent="blue"
              note="You added"
              noteValue={String(stats.extras.sitesNote)}
            />
            <StatCard
              title="Workers On Site"
              value={stats.workersOnSite.toLocaleString()}
              percent="8.2%"
              accent="blue"
              note="You added"
              noteValue={String(stats.extras.workersNote)}
            />
            <StatCard
              title="Open Tasks"
              value={stats.openTasks.toLocaleString()}
              percent="5.4%"
              accent="orange"
              note="You finished"
              noteValue={String(stats.extras.tasksNote)}
            />
            <StatCard
              title="Safety Incidents"
              value={stats.incidents.toLocaleString()}
              percent="2.1%"
              accent="orange"
              note="You logged"
              noteValue={String(stats.extras.incidentsNote)}
            />
          </section>
        )}

        <section className="charts-row" key={reloadKey}>
          <ActivityChart />
          <MaterialsChart />
        </section>

        <footer className="page-footer">
          Team project — UI by Meya · backend & data by teammates
        </footer>
      </main>
    </div>
  );
}

export default App;
