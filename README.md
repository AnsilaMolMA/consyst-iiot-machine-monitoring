# Industrial IoT Machine Monitoring Dashboard

A full-stack factory-floor telemetry and machine monitoring dashboard built for the **Full Stack Developer Machine Test**. The application enables plant supervisors to monitor machine health metrics (temperature, vibration, status) at a glance and acknowledge critical equipment faults.

---

## 1. Tech Stack

- **Backend**: Node.js, Express.js, CORS, Nodemon
- **Frontend**: React 18, Vite, Redux Toolkit (`@reduxjs/toolkit`, `react-redux`), Lucide Icons
- **State Management**: Redux Toolkit (`createSlice`, `createAsyncThunk`)
- **Data Persistence**: In-memory store initialized from and mirrored to `backend/machines.json`
- **Styling**: Responsive Vanilla CSS with an industrial SCADA dark mode aesthetic

---

## 2. Project Directory Structure

```
Consyst-IIoT-Dashboard/
├── package.json                 # Root script runner for convenience
├── README.md                    # Setup, architecture & test documentation
│
├── backend/                     # Backend REST API (Node.js + Express)
│   ├── package.json
│   ├── machines.json            # Seed dataset with 4 machine records
│   └── server.js                # Express app, CORS, routes, validation, in-memory store
│
└── frontend/                    # Frontend SPA (React + Vite + Redux Toolkit)
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── app/
        │   └── store.js         # Redux Toolkit configureStore
        ├── features/
        │   └── machines/
        │       └── machineSlice.js # Async thunks (fetchMachines, acknowledgeFault) + reducers
        ├── components/
        │   ├── Header.jsx       # SCADA brand header with live clock & status
        │   ├── StatsOverview.jsx# KPI overview cards (Total, Running, Idle, Fault)
        │   ├── FilterBar.jsx    # Search input, status filter pills, manual refresh
        │   ├── MachineGrid.jsx  # Responsive grid with empty state handling
        │   ├── MachineCard.jsx  # Telemetry card with color status, gauges, Ack button
        │   ├── MachineDetailModal.jsx # Detail modal with full telemetry & audit info
        │   ├── StatusBadge.jsx  # Reusable color-coded status badge
        │   └── StateIndicators.jsx # Loading radar & error banner with retry action
        ├── styles/
        │   ├── index.css        # CSS custom properties, tokens, reset
        │   └── dashboard.css    # Responsive cards, modal, badges, animations
        ├── App.jsx              # Main dashboard view
        └── main.jsx             # React DOM root wrapped with Redux Provider
```

---

## 3. Features Implemented

1. **Machine Health Grid**:
   - Shows all machines with Name, ID, Status, Temperature (°C), and Vibration (mm/s).
   - Visual telemetry progress bars with threshold warning indicators (Temp >= 80°C, Vib >= 5.0 mm/s).
2. **Color-Coded Status Demarcation**:
   - **Green** for `running`
   - **Yellow / Amber** for `idle`
   - **Red** for `fault` (includes animated pulsing border glow)
3. **Redux Toolkit State Management**:
   - `fetchMachines` async thunk dispatches on mount.
   - Global state stores items, loading indicators, error banners, search terms, and active filters.
4. **Search & Filter**:
   - Live text search across machine names and IDs.
   - Status filters: **All**, **Running**, **Idle**, **Fault** with dynamic machine counts.
   - Interactive KPI cards double as one-click filters.
5. **Machine Detail Panel / Modal**:
   - Clicking any machine opens a comprehensive modal with core temperature, vibration intensity, safe operating ranges, local & UTC last report timestamps, and raw ISO timestamp.
   - Supports keyboard dismissal via `Escape` or backdrop click.
6. **Fault Acknowledgment Flow**:
   - **"Acknowledge Fault"** button is rendered **strictly** for machines in `fault` status.
   - Clicking it dispatches the `acknowledgeFault` Redux async thunk.
   - Calls `PATCH /api/machines/:id/status` with payload `{ status: 'idle' }`.
   - On response, Redux store updates the machine to `idle`, refreshes `lastUpdated`, and updates UI immediately.
7. **Robust Error & Loading States**:
   - Radar pulse loader during initial load.
   - High-visibility error banner with a **"Retry"** button if the backend server is unreachable.

---

## 4. Setup & Run Instructions

### Prerequisites
- Node.js (v18+ recommended)
- npm (v9+)

### Step 1: Navigate to the Project
```bash
cd Consyst-IIoT-Dashboard
```

### Step 2: Install Dependencies
Run in two separate terminals or sequentially:

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Step 3: Run the Application
Open two terminal windows:

**Terminal 1 (Backend Server):**
```bash
cd backend
npm start
# Server runs on http://localhost:5000
```

**Terminal 2 (Frontend Client):**
```bash
cd frontend
npm run dev
# Vite runs on http://localhost:5173
```

Open **`http://localhost:5173`** in your browser to view the dashboard.

---

## 5. REST API Documentation

| Method | Endpoint | Description | Status Codes |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/machines` | Returns all machines from in-memory array | `200 OK` |
| `GET` | `/api/machines/:id` | Returns single machine matching `:id` | `200 OK`, `404 Not Found` |
| `PATCH` | `/api/machines/:id/status` | Updates status (`running`, `idle`, `fault`) and `lastUpdated` | `200 OK`, `400 Bad Request`, `404 Not Found` |

---

## 6. How to Test Endpoints

### Using Postman or cURL
1. **Get All Machines**:
   ```bash
   curl http://localhost:5000/api/machines
   ```
2. **Get Single Machine**:
   ```bash
   curl http://localhost:5000/api/machines/M-101
   ```
3. **Acknowledge Fault / Update Status**:
   ```bash
   curl -X PATCH http://localhost:5000/api/machines/M-102/status -H "Content-Type: application/json" -d "{\"status\":\"idle\"}"
   ```
4. **Test 400 Validation Error (Invalid Status)**:
   ```bash
   curl -X PATCH http://localhost:5000/api/machines/M-102/status -H "Content-Type: application/json" -d "{\"status\":\"offline\"}"
   ```

---

## 7. What I Would Improve With More Time

With additional development time, I would:
1. **Real-time WebSockets / MQTT Streaming**: Replace polling with Socket.io or MQTT subscriptions to stream live sensor readings with zero page latency.
2. **Database Integration**: Migrate the in-memory/JSON store to MongoDB or PostgreSQL using Prisma/Mongoose with database indexing on machine IDs and status.
3. **Historical Telemetry Charts**: Implement interactive time-series charts (using Chart.js or Recharts) in the detail panel to visualize 24-hour temperature and vibration degradation trends.
4. **Role-Based Access Control (RBAC)**: Add JWT authentication so only authorized maintenance operators can acknowledge faults, including operator ID logging in an audit trail.

---

## 8. AI Usage Disclosure

In compliance with the assessment guidelines:

- Google Antigravity (Gemini) was used as an AI-assisted development tool for code scaffolding, Redux Toolkit architecture, debugging, test verification, and CSS    styling.

- ChatGPT was used for technical guidance, understanding implementation concepts, and troubleshooting.

- The generated code and application functionality were reviewed and tested against the assessment requirements.

