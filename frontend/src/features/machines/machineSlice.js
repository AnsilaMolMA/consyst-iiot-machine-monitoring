import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_BASE_URL = "http://localhost:5000/api/machines";

// ---------------------------------------------------------------------------
// Async Thunk: Fetch all machines from GET /api/machines
// ---------------------------------------------------------------------------
export const fetchMachines = createAsyncThunk(
  "machines/fetchMachines",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(API_BASE_URL);

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        return rejectWithValue(errData.message || `HTTP Error ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (err) {
      return rejectWithValue(
        err.message || "Failed to connect to backend server. Make sure port 5000 is running."
      );
    }
  }
);

// ---------------------------------------------------------------------------
// Async Thunk: Acknowledge fault via PATCH /api/machines/:id/status (sets status to 'idle')
// ---------------------------------------------------------------------------
export const acknowledgeFault = createAsyncThunk(
  "machines/acknowledgeFault",
  async (machineId, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${machineId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ status: "idle" })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        return rejectWithValue(errData.message || `HTTP Error ${response.status}`);
      }

      const updatedMachine = await response.json();
      return updatedMachine;
    } catch (err) {
      return rejectWithValue(err.message || "Network error while acknowledging fault.");
    }
  }
);

// ---------------------------------------------------------------------------
// Initial State
// ---------------------------------------------------------------------------
const initialState = {
  items: [],
  loading: false,
  error: null,
  selectedMachineId: null,
  searchTerm: "",
  statusFilter: "ALL", // 'ALL' | 'running' | 'idle' | 'fault'
  acknowledgingId: null, // Track specific machine being acknowledged
  lastFetched: null
};

// ---------------------------------------------------------------------------
// Machine Slice
// ---------------------------------------------------------------------------
const machineSlice = createSlice({
  name: "machines",
  initialState,
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
    },
    selectMachine: (state, action) => {
      state.selectedMachineId = action.payload;
    },
    clearSelectedMachine: (state) => {
      state.selectedMachineId = null;
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    // fetchMachines
    builder
      .addCase(fetchMachines.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMachines.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.lastFetched = new Date().toISOString();
      })
      .addCase(fetchMachines.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to load machines.";
      });

    // acknowledgeFault
    builder
      .addCase(acknowledgeFault.pending, (state, action) => {
        state.acknowledgingId = action.meta.arg;
        state.error = null;
      })
      .addCase(acknowledgeFault.fulfilled, (state, action) => {
        state.acknowledgingId = null;
        const index = state.items.findIndex((m) => m.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(acknowledgeFault.rejected, (state, action) => {
        state.acknowledgingId = null;
        state.error = action.payload || "Failed to acknowledge fault.";
      });
  }
});

export const {
  setSearchTerm,
  setStatusFilter,
  selectMachine,
  clearSelectedMachine,
  clearError
} = machineSlice.actions;

export default machineSlice.reducer;
