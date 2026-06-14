# RailMitra Dashboard — Railway Predictive Intelligence

**Railway Predictive Intelligence / RailMitra Dashboard** is an AI-assisted railway operations monitoring UI. It provides a real-time style panel for:
- **Risk monitoring** using ML prediction outputs (risk score + class)
- **Sensor visibility** (live sensor snapshot per run)
- **Maintenance intelligence** (alerts with severity/status + recommended actions)
- **Real-time ML support** (ability to trigger ML prediction for a selected run)

This repo contains the **frontend dashboard** (React + Vite + TypeScript).

---

## Features

### 1) Run Controls
- Loads available **Prediction Run IDs** from the backend.
- Allows switching between runs.
- Provides **“Run ML Prediction”** action for the selected run.
- Supports **Auto Refresh** (refreshes dashboard data every ~10 seconds).

### 2) KPI Overview
Shows summary metrics for the selected run:
- Total Predictions
- Class counts: **Normal / Inspect / Urgent**
- Average Risk Score

### 3) Live Sensor Snapshot
- Displays recent sensor metrics for the selected run (UI currently renders vibration, temperature, acceleration, noise).
- Uses the latest snapshot returned by the backend.

### 4) Risk Trend (Analytics)
- Renders a simple bar-style “Risk Trend” timeline.

### 5) Alert Distribution (Analytics)
- Shows distribution of alerts by status (e.g., Open / In Review / Closed).

### 6) Class Distribution (Analytics)
- Shows distribution of predicted classes (Normal / Inspect / Urgent).

### 7) Alerts Panel
- Table view of alerts for the selected run.
- Shows severity, recommended action, and status.
- Provides inline actions (if status isn’t **Closed**):
  - **Review** → sets status to **In Review**
  - **Close** → sets status to **Closed**
- Each alert supports **“View Details”** (opens a modal).

### 8) Predictions Panel
- Table view of all predictions for the selected run.
- Includes: prediction id, segment id, predicted class, risk score, confidence.
- Each prediction supports **“View Details”** (opens a modal).

### 9) Segment Details Modal
When you click **View Details**, the dashboard:
- fetches **Track Segment Details** by segmentId
- shows metadata (region, window length, pass date, coordinates, true label/label source)
- shows extracted signal features (rms, variance, peak, energy, crest factor, kurtosis, FFT bands, etc.)

---

## Architecture (How the dashboard works)

### Frontend
- React pages/components live in `src/components/`
- Main dashboard page is implemented in:
  - `src/components/Dashboard.tsx`

### API client
All network calls and frontend types are in:
- `src/api/index.ts`

This file also provides **demo fallback data** when the backend is unavailable.

### Backend integration points (expected)
The frontend attempts to read from:
- **Backend/API Base URL** (optional): `VITE_API_BASE_URL`
- **ML Service URL** (optional): `VITE_ML_API_URL` (defaults to `http://localhost:8000`)

If `VITE_API_BASE_URL` is not set / backend is unreachable, the UI uses demo data so you can still view the dashboard.

If the ML service is unavailable, clicking **Run ML Prediction** falls back to demo prediction results.

---

## Environment Variables

Create a `.env` file in the project root (same folder as `package.json`), for example:

```bash
# Frontend -> Backend
VITE_API_BASE_URL=http://localhost:5000

# Frontend -> ML service
VITE_ML_API_URL=http://localhost:8000
```

### Defaults used by the code
- `VITE_API_BASE_URL`: if not provided, frontend demo fallback is used.
- `VITE_ML_API_URL`: defaults to **`http://localhost:8000`**.

---

## Backend Endpoints Used by the Frontend

The dashboard calls these endpoints (paths are from `src/api/index.ts`):

### Runs
- `GET  {VITE_API_BASE_URL}/api/runs`

### Predictions
- `GET  {VITE_API_BASE_URL}/api/predictions/summary/{runId}`
- `GET  {VITE_API_BASE_URL}/api/predictions/run/{runId}`

### Alerts
- `GET  {VITE_API_BASE_URL}/api/alerts/run/{runId}`
- `PATCH {VITE_API_BASE_URL}/api/alerts/{alertId}/status`
  - body: `{ "status": "In Review" | "Closed" }`

### Segments / Details
- `GET {VITE_API_BASE_URL}/api/segments/{segmentId}`

### Sensors / Snapshot
- `GET {VITE_API_BASE_URL}/api/sensors/snapshot/{runId}`

### Analytics
- `GET {VITE_API_BASE_URL}/api/analytics/risk-trend/{runId}`
- `GET {VITE_API_BASE_URL}/api/analytics/alert-distribution/{runId}`
- `GET {VITE_API_BASE_URL}/api/analytics/class-distribution/{runId}`

---

## ML Service Calls (triggered by UI)

When you click **Run ML Prediction**, the frontend:
1. Fetches sensor snapshot for the run from the backend (or demo fallback).
2. For each sensor/segment, prepares a `features` payload.
3. Calls the ML service per segment:

- `POST {VITE_ML_API_URL}/predict`
  - body example: `{ "features": { ... } }`

It also defines a health check function (not currently used in the UI component):
- `GET {VITE_ML_API_URL}/health`

If the ML service is unreachable, the frontend falls back to demo ML prediction.

---

## How to Run the Project (Frontend)

### 1) Prerequisites
- Node.js installed
- npm available

### 2) Install dependencies
From the project root:

```bash
npm install
```

### 3) Start the development server
```bash
npm run dev
```

Then open the URL shown in your terminal (typically `http://localhost:5173`).

### 4) Build for production
```bash
npm run build
```

### 5) Preview the production build
```bash
npm run preview
```

---

## How to Use the Dashboard (Quick Walkthrough)

1. **Launch the dashboard**
   - Use demo mode automatically if backend URLs aren’t configured.
2. **Select a Run ID**
   - Use the dropdown in the top-right run controls.
3. **View data panels**
   - Overview: KPIs + Top Risky Segments
   - Live Sensor Snapshot
   - Risk Trend + Distributions
   - Alerts and Predictions tables
4. **Trigger ML prediction** (optional)
   - Click **Run ML Prediction** to request ML runs for the selected run.
5. **View details**
   - Click **View Details** on any alert/prediction to open the Segment Details modal.

---

## Troubleshooting

### Backend not running / API endpoints unreachable
- Symptom: UI displays partial dashboard data.
- Behavior: frontend uses **demo fallback data** and still renders the dashboard.
- Fix: set `VITE_API_BASE_URL` to a reachable backend base URL.

### ML service not running
- Symptom: clicking **Run ML Prediction** may not update data as expected.
- Behavior: frontend falls back to demo ML prediction.
- Fix: ensure `VITE_ML_API_URL` is reachable and ML service exposes `POST /predict`.

---

## Project Structure (Frontend)

- `index.html` — Vite entry HTML
- `src/main.tsx` — React mount
- `src/App.tsx` — app root (renders Dashboard)
- `src/components/Dashboard.tsx` — primary dashboard UI and logic
- `src/api/index.ts` — types + API functions + demo fallbacks
- `src/index.css` — global styles
- `vite.config.ts` — Vite configuration

---

## Notes
- This repository currently focuses on the **frontend dashboard**.
- The dashboard expects a separate **backend service** (data + alert/prediction/segment endpoints) and a separate **ML service** (prediction).
- Even without backend/services, the UI can operate in demo mode using the fallback generators.

