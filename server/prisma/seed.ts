import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Clear old data so we can re-seed easily
  await prisma.materialUse.deleteMany();
  await prisma.incident.deleteMany();
  await prisma.task.deleteMany();
  await prisma.worker.deleteMany();
  await prisma.activityLog.deleteMany();
  await prisma.site.deleteMany();

  const siteA = await prisma.site.create({
    data: {
      name: "Riverside Apartments",
      location: "Downtown",
      status: "active",
    },
  });

  const siteB = await prisma.site.create({
    data: {
      name: "Harbor Bridge Repair",
      location: "East Side",
      status: "active",
    },
  });

  const siteC = await prisma.site.create({
    data: {
      name: "School Wing Extension",
      location: "North District",
      status: "paused",
    },
  });

  // Workers
  await prisma.worker.createMany({
    data: [
      { name: "Alex Kim", role: "Foreman", onSite: true, siteId: siteA.id },
      { name: "Sam Lee", role: "Electrician", onSite: true, siteId: siteA.id },
      { name: "Jordan Pat", role: "Mason", onSite: true, siteId: siteA.id },
      { name: "Casey Ng", role: "Carpenter", onSite: false, siteId: siteA.id },
      { name: "Riley Cox", role: "Welder", onSite: true, siteId: siteB.id },
      { name: "Morgan Diaz", role: "Laborer", onSite: true, siteId: siteB.id },
      { name: "Taylor Brooks", role: "Surveyor", onSite: true, siteId: siteB.id },
      { name: "Jamie Ortiz", role: "Painter", onSite: false, siteId: siteC.id },
    ],
  });

  // Tasks
  await prisma.task.createMany({
    data: [
      { title: "Pour foundation slab", status: "open", siteId: siteA.id },
      { title: "Install electrical conduits", status: "open", siteId: siteA.id },
      { title: "Frame second floor", status: "done", siteId: siteA.id },
      { title: "Inspect steel joints", status: "open", siteId: siteB.id },
      { title: "Replace damaged beams", status: "open", siteId: siteB.id },
      { title: "Paint classrooms", status: "open", siteId: siteC.id },
      { title: "Order windows", status: "done", siteId: siteC.id },
    ],
  });

  // Incidents
  await prisma.incident.createMany({
    data: [
      {
        note: "Minor slip near scaffolding",
        severity: "low",
        siteId: siteA.id,
      },
      {
        note: "Hard hat not worn in zone B",
        severity: "medium",
        siteId: siteB.id,
      },
      {
        note: "Tool left on walkway",
        severity: "low",
        siteId: siteB.id,
      },
    ],
  });

  // Materials used this week (bar chart)
  await prisma.materialUse.createMany({
    data: [
      { material: "Cement", amount: 40, day: "Mo", siteId: siteA.id },
      { material: "Cement", amount: 55, day: "Tu", siteId: siteA.id },
      { material: "Steel", amount: 30, day: "We", siteId: siteB.id },
      { material: "Steel", amount: 48, day: "Th", siteId: siteB.id },
      { material: "Wood", amount: 22, day: "Fr", siteId: siteA.id },
      { material: "Wood", amount: 35, day: "Sa", siteId: siteC.id },
      { material: "Cement", amount: 28, day: "Su", siteId: siteA.id },
    ],
  });

  // Activity for area chart (week)
  await prisma.activityLog.createMany({
    data: [
      { day: "Mon", visitors: 45, workers: 20 },
      { day: "Tue", visitors: 70, workers: 28 },
      { day: "Wed", visitors: 55, workers: 25 },
      { day: "Thu", visitors: 90, workers: 32 },
      { day: "Fri", visitors: 80, workers: 30 },
      { day: "Sat", visitors: 40, workers: 15 },
      { day: "Sun", visitors: 25, workers: 10 },
    ],
  });

  console.log("Seed done — construction sample data is ready.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
