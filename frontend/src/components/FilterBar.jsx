import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Search, X, RefreshCw } from "lucide-react";
import {
  setSearchTerm,
  setStatusFilter,
  fetchMachines
} from "../features/machines/machineSlice";

export const FilterBar = () => {
  const dispatch = useDispatch();
  const searchTerm = useSelector((state) => state.machines.searchTerm);
  const statusFilter = useSelector((state) => state.machines.statusFilter);
  const loading = useSelector((state) => state.machines.loading);
  const items = useSelector((state) => state.machines.items);

  const filterOptions = [
    { id: "ALL", label: "All", count: items.length },
    {
      id: "running",
      label: "Running",
      count: items.filter((m) => m.status === "running").length
    },
    {
      id: "idle",
      label: "Idle",
      count: items.filter((m) => m.status === "idle").length
    },
    {
      id: "fault",
      label: "Fault",
      count: items.filter((m) => m.status === "fault").length
    }
  ];

  return (
    <div className="filter-bar">
      {/* Search Input */}
      <div className="search-box">
        <Search size={18} className="search-icon" />
        <input
          type="text"
          placeholder="Search by machine name or ID..."
          value={searchTerm}
          onChange={(e) => dispatch(setSearchTerm(e.target.value))}
          className="search-input"
        />
        {searchTerm && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={() => dispatch(setSearchTerm(""))}
            title="Clear search"
          >
            <X size={15} />
          </button>
        )}
      </div>

      {/* Filter Tabs & Refresh Action */}
      <div className="filter-actions-row">
        <div className="filter-pills" role="tablist">
          {filterOptions.map(({ id, label, count }) => {
            const isActive = statusFilter.toLowerCase() === id.toLowerCase();
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-pill ${isActive ? "pill-active" : ""}`}
                onClick={() => dispatch(setStatusFilter(id))}
              >
                <span>{label}</span>
                <span className="pill-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Refresh API Button */}
        <button
          type="button"
          className="btn-refresh"
          onClick={() => dispatch(fetchMachines())}
          disabled={loading}
          title="Refresh telemetry data"
        >
          <RefreshCw size={15} className={loading ? "spinner" : ""} />
          <span className="refresh-text">Refresh</span>
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
