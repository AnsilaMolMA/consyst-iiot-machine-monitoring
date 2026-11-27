const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;

// Path to seed data file
const DATA_FILE = path.join(__dirname, "machines.json");

// Middleware
app.use(cors());
app.use(express.json());

// Request logger for development
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// In-memory array initialized from machines.json
let machines = [];

try {
  const rawData = fs.readFileSync(DATA_FILE, "utf-8");
  // Defensive: Strip UTF-8 BOM if present
  const cleanData = rawData.replace(/^\uFEFF/, "");
  machines = JSON.parse(cleanData);
  console.log(`Loaded ${machines.length} machines from ${DATA_FILE}`);
} catch (err) {
  console.error("Failed to load initial machines.json. Initializing with empty array.", err);
  machines = [];
}

// Helper function to persist state back to machines.json (non-blocking)
const persistMachines = () => {
  fs.writeFile(DATA_FILE, JSON.stringify(machines, null, 2), "utf-8", (err) => {
    if (err) {
      console.error("Error persisting machines to machines.json:", err);
    }
  });
};

// Allowed statuses
const VALID_STATUSES = ["running", "idle", "fault"];

// ----------------------------------------------------
// Health check route
// ----------------------------------------------------
app.get("/", (req, res) => {
  res.status(200).json({
    name: "Industrial IoT Machine Monitoring API",
    version: "1.0.0",
    status: "online",
    endpoints: {
      getAllMachines: "GET /api/machines",
      getMachineById: "GET /api/machines/:id",
      updateStatus: "PATCH /api/machines/:id/status"
    }
  });
});

// ----------------------------------------------------
// 1. GET /api/machines
// Return all machines
// ----------------------------------------------------
app.get("/api/machines", (req, res) => {
  try {
    return res.status(200).json(machines);
  } catch (err) {
    return res.status(500).json({
      error: "Internal Server Error",
      message: "An unexpected error occurred while fetching machines."
    });
  }
});

// ----------------------------------------------------
// 2. GET /api/machines/:id
// Return one machine by ID, 404 if not found
// ----------------------------------------------------
app.get("/api/machines/:id", (req, res) => {
  try {
    const { id } = req.params;
    const machine = machines.find((m) => m.id.toLowerCase() === id.toLowerCase());

    if (!machine) {
      return res.status(404).json({
        error: "Not Found",
        message: `Machine with ID '${id}' was not found.`
      });
    }

    return res.status(200).json(machine);
  } catch (err) {
    return res.status(500).json({
      error: "Internal Server Error",
      message: "An unexpected error occurred while fetching the machine."
    });
  }
});

// ----------------------------------------------------
// 3. PATCH /api/machines/:id/status
// Update status (e.g. acknowledge a fault -> set to idle) and lastUpdated
// ----------------------------------------------------
app.patch("/api/machines/:id/status", (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Validate body
    if (!status || typeof status !== "string") {
      return res.status(400).json({
        error: "Bad Request",
        message: "Field 'status' is required and must be a string."
      });
    }

    const normalizedStatus = status.toLowerCase().trim();

    if (!VALID_STATUSES.includes(normalizedStatus)) {
      return res.status(400).json({
        error: "Bad Request",
        message: `Invalid status '${status}'. Allowed statuses are: ${VALID_STATUSES.join(", ")}.`
      });
    }

    // Find machine
    const machineIndex = machines.findIndex((m) => m.id.toLowerCase() === id.toLowerCase());

    if (machineIndex === -1) {
      return res.status(404).json({
        error: "Not Found",
        message: `Machine with ID '${id}' was not found.`
      });
    }

    // Update status and timestamp
    machines[machineIndex].status = normalizedStatus;
    machines[machineIndex].lastUpdated = new Date().toISOString();

    // Persist to JSON file
    persistMachines();

    return res.status(200).json(machines[machineIndex]);
  } catch (err) {
    return res.status(500).json({
      error: "Internal Server Error",
      message: "An unexpected error occurred while updating the machine status."
    });
  }
});

// ----------------------------------------------------
// Catch-all 404 Handler for undefined routes
// ----------------------------------------------------
app.use((req, res) => {
  res.status(404).json({
    error: "Not Found",
    message: `Cannot ${req.method} ${req.originalUrl}. Route does not exist.`
  });
});

// ----------------------------------------------------
// Global Error Handler
// ----------------------------------------------------
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({
    error: "Internal Server Error",
    message: err.message || "An unexpected error occurred on the server."
  });
});

// ----------------------------------------------------
// Start Server
// ----------------------------------------------------
app.listen(PORT, () => {
  console.log(`===============================================`);
  console.log(` Industrial IoT Backend Server Running`);
  console.log(` Port: ${PORT}`);
  console.log(` URL:  http://localhost:${PORT}`);
  console.log(`===============================================`);
});
