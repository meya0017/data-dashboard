import "dotenv/config";
import express from "express";
import cors from "cors";
import prisma from "./db";
import dashboardRoutes from "./routes/dashboard";

const app = express();
const PORT = 5001;

app.use(cors());
app.use(express.json());

// Dashboard API (stats + charts)
app.use("/api/dashboard", dashboardRoutes);

app.get("/api/health", (_req, res) => {
  res.json({ message: "Construction dashboard server is running!" });
});

app.get("/api/db-check", async (_req, res) => {
  try {
    const sites = await prisma.site.count();
    const workers = await prisma.worker.count();
    const tasks = await prisma.task.count();
    const incidents = await prisma.incident.count();
    const materials = await prisma.materialUse.count();
    const activity = await prisma.activityLog.count();

    res.json({
      message: "Database connected!",
      counts: { sites, workers, tasks, incidents, materials, activity },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Database connection failed" });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
