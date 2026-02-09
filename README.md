# SubsiGuard Frontend

SubsiGuard is a hackathon MVP dashboard for detecting leakage and fraud in Indian government subsidy programs including PDS, PM-KISAN, LPG, and MGNREGA.

## Tech Stack

- **Framework**: Next.js 15 (App Router) + TypeScript
- **Data Fetching**: TanStack Query v5
- **Styling**: Tailwind CSS + shadcn/ui
- **Charts**: Recharts
- **Map**: react-leaflet + OpenStreetMap
- **Icons**: Lucide React
- **Notifications**: Sonner
- **PDF Export**: jsPDF + autoTable
- **Animations**: canvas-confetti

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.local.example .env.local
   ```
   Update `NEXT_PUBLIC_API_URL` if needed (default: `http://localhost:8000`)

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open** [http://localhost:3000](http://localhost:3000)

## Project Structure

```
app/
├── layout.tsx          # Root layout with providers
├── providers.tsx       # TanStack Query provider
├── page.tsx           # Landing page
├── upload/            # CSV upload page
├── dashboard/         # Main dashboard
└── results/[fileId]/  # Detailed results page

components/
├── ui/                # shadcn/ui components
├── kpi-card.tsx       # KPI display card
├── data-table.tsx     # Sortable table
├── fraud-score-badge.tsx
├── csv-dropzone.tsx
├── india-heatmap.tsx
└── export-buttons.tsx

lib/
├── api.ts            # API utilities
└── utils.ts          # Helper functions

hooks/
├── use-upload-csv.ts
├── use-analyze.ts
├── use-get-results.ts
└── use-synthetic-data.ts
```

## Features

- 📊 **Real-time Analytics**: KPI cards, charts, and state-wise heatmaps
- 🔍 **Fraud Detection**: AI-powered analysis of subsidy data
- 📁 **CSV Upload**: Drag-and-drop interface with preview
- 📈 **Interactive Charts**: Bar, pie, histogram, and timeline visualizations
- 🗺️ **India Heatmap**: State-level fraud intensity visualization
- 📄 **Export**: PDF reports and CSV downloads
- 🎨 **Dark Theme**: Professional navy and emerald color scheme
- 📱 **Responsive**: Mobile-first design

## Development

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## License

MIT
