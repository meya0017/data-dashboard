// Small helpers to load dashboard data from our API

export type Stats = {
  activeSites: number;
  workersOnSite: number;
  openTasks: number;
  incidents: number;
  extras: {
    sitesNote: number;
    workersNote: number;
    tasksNote: number;
    incidentsNote: number;
  };
};

export type ActivityPoint = {
  day: string;
  visitors: number;
  workers: number;
};

export type MaterialPoint = {
  day: string;
  amount: number;
};

export async function fetchStats(): Promise<Stats> {
  const res = await fetch("/api/dashboard/stats");
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Could not load stats");
  }
  return data as Stats;
}

export async function fetchActivity(range: "week" | "month") {
  const res = await fetch(`/api/dashboard/activity?range=${range}`);
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Could not load activity");
  }
  return data as { range: string; data: ActivityPoint[] };
}

export async function fetchMaterials() {
  const res = await fetch("/api/dashboard/materials");
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Could not load materials");
  }
  return data as { title: string; total: number; data: MaterialPoint[] };
}
