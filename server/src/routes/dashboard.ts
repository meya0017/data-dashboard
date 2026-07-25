import { Router } from "express";
import prisma from "../db";

const router = Router();

// Stats for the 4 top cards
router.get("/stats", async (_req, res) => {
  try {
    const activeSites = await prisma.site.count({
      where: { status: "active" },
    });

    const workersOnSite = await prisma.worker.count({
      where: { onSite: true },
    });

    const openTasks = await prisma.task.count({
      where: { status: "open" },
    });

    const incidents = await prisma.incident.count();

    res.json({
      activeSites,
      workersOnSite,
      openTasks,
      incidents,
      // small extra numbers for the card subtitles (student-style)
      extras: {
        sitesNote: 1,
        workersNote: 2,
        tasksNote: 3,
        incidentsNote: 1,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not load stats" });
  }
});

// Area chart — site activity by day (week or month)
router.get("/activity", async (req, res) => {
  try {
    const range = req.query.range === "month" ? "month" : "week";

    const rows = await prisma.activityLog.findMany({
      orderBy: { id: "asc" },
    });

    // For this student project we only seeded a week.
    // Month just repeats the week data so the toggle still works.
    const data = rows.map((row) => ({
      day: row.day,
      visitors: row.visitors,
      workers: row.workers,
    }));

    res.json({ range, data });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not load activity" });
  }
});

// Bar chart — materials used this week
router.get("/materials", async (_req, res) => {
  try {
    const rows = await prisma.materialUse.findMany({
      orderBy: { id: "asc" },
    });

    // Group amounts by day (Mo, Tu, ...)
    const byDay: Record<string, number> = {};
    for (const row of rows) {
      byDay[row.day] = (byDay[row.day] || 0) + row.amount;
    }

    const dayOrder = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
    const data = dayOrder.map((day) => ({
      day,
      amount: byDay[day] || 0,
    }));

    const total = data.reduce((sum, item) => sum + item.amount, 0);

    res.json({
      title: "This Week Statistics",
      total,
      data,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not load materials" });
  }
});

export default router;
