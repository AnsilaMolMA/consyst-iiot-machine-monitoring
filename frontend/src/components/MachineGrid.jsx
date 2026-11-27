import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { SearchX, Filter } from "lucide-react";
import MachineCard from "./MachineCard";
import { setSearchTerm, setStatusFilter } from "../features/machines/machineSlice";

export const MachineGrid = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.machines.items);
  const searchTerm = useSelector((state) => state.machines.searchTerm);
  const statusFilter = useSelector((state) => state.machines.statusFilter);

  // Apply search & status filter
  const filteredMachines = items.filter((machine) => {
    // 1. Status Filter
    const matchesStatus =
      statusFilter === "ALL" ||
      machine.status.toLowerCase() === statusFilter.toLowerCase();

    // 2. Search filter (by name or ID)
    const term = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !term ||
      machine.name.toLowerCase().includes(term) ||
      machine.id.toLowerCase().includes(term);

    return matchesStatus && matchesSearch;
  });

  if (filteredMachines.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon-wrap">
          <SearchX size={36} />
        </div>
        <h3 className="empty-title">No Machines Found</h3>
        <p className="empty-desc">
          No machine matches the search query &quot;{searchTerm}&quot; and filter &quot;{statusFilter}&quot;.
        </p>
        <button
          type="button"
          className="btn-reset-filters"
          onClick={() => {
            dispatch(setSearchTerm(""));
            dispatch(setStatusFilter("ALL"));
          }}
        >
          Reset Search & Filters
        </button>
      </div>
    );
  }

  return (
    <div className="machine-grid">
      {filteredMachines.map((machine) => (
        <MachineCard key={machine.id} machine={machine} />
      ))}
    </div>
  );
};

export default MachineGrid;
