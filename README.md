# SubsiGuard – Subsidy Leakage & Fraud Detection Dashboard

A modern, high-performance dashboard built for hackathon usage to detect and visualize subsidy anomalies.

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS + shadcn/ui (Dark Mode)
- **Visualization:** Recharts, Leaflet Maps
- **State:** React Query

## Setup & Run

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment**
   Copy the example env file:
   ```bash
   cp .env.local.example .env.local
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Backend
This frontend expects a backend running at `http://localhost:8000`.
