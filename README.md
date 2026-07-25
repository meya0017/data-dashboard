# data-dashboard

A data dashboard for monitoring construction site operations, including workers, tasks, materials, and safety incidents.

## Team roles

- **Meya (me):** UI design and frontend — layout, colors, header, stat cards, and charts
- **Teammates:** the rest of the project — backend, database, API, data models, and project planning

The dashboard shows construction site data (sites, workers, tasks, incidents, materials) loaded from a SQL database through an API our team built.

## Screenshots

### Our SiteDash UI (this project)

![SiteDash — Active Sites, Workers, Tasks, Materials](docs/screenshots/dashboard.png)

## Features

- Top bar with search, notifications, and profile
- Stat cards: Active Sites, Workers On Site, Open Tasks, Safety Incidents
- Site Activity area chart (Week / Month toggle)
- Materials Used bar chart
- Data loaded from a Node.js API + SQLite database

## Tech Stack

| Layer | Tools |
|-------|--------|
| Frontend | React, TypeScript, Vite, Tailwind, Recharts |
| Backend | Node.js, Express, TypeScript |
| Database | SQLite + Prisma |

## What I worked on (UI)

- Dashboard layout matching our team sample design
- CSS color palette (blue, orange, teal)
- Connecting the UI cards and charts to the team API

## What I learned

- Building a dashboard layout with React
- Using CSS variables for a shared color theme
- Fetching API data into cards and charts
- Working on UI as part of a team project

## Future Improvements

- Add filters by construction site
- Add login for site managers
- Deploy the app online
- Add more chart types (safety trends, task progress)

## Run Locally

```bash
git clone <your-repo-url>
cd data-dashboard
```

**Backend** (port 5001)

```bash
cd server
npm install
cp .env.example .env
npx prisma migrate dev
npm run db:seed
npm run dev
```

**Frontend** (port 5174) — new terminal

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5174

## Project structure

```
data-dashboard/
  client/   → React UI (my part)
  server/   → Express API + Prisma (teammates)
```
