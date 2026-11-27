import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Server, Activity, PauseCircle, AlertTriangle } from "lucide-react";
import { setStatusFilter } from "../features/machines/machineSlice";

export const StatsOverview = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.machines.items);
  const currentFilter = useSelector((state) => state.machines.statusFilter);

  const total = items.length;
  const running = items.filter((m) => m.status === "running").length;
  const idle = items.filter((m) => m.status === "idle").length;
  const fault = items.filter((m) => m.status === "fault").length;

  const stats = [
    {
      id: "ALL",
      label: "Total Monitored",
      count: total,
      Icon: Server,
      colorClass: "stat-total",
      badgeColor: "#3b82f6"
    },
    {
      id: "running",
      label: "Running",
      count: running,
      Icon: Activity,
      colorClass: "stat-running",
      badgeColor: "#10b981"
    },
    {
      id: "idle",
      label: "Idle / Standby",
      count: idle,
      Icon: PauseCircle,
      colorClass: "stat-idle",
      badgeColor: "#f59e0b"
    },
    {
      id: "fault",
      label: "Active Faults",
      count: fault,
      Icon: AlertTriangle,
      colorClass: "stat-fault",
      badgeColor: "#ef4444"
    }
  ];

  return (
    <div className="stats-grid">
      {stats.map(({ id, label, count, Icon, colorClass }) => {
        const isSelected = currentFilter.toLowerCase() === id.toLowerCase();
        return (
          <div
            key={id}
            className={`stat-card ${colorClass} ${isSelected ? "stat-card-active" : ""}`}
            onClick={() => dispatch(setStatusFilter(id))}
            role="button"
            tabIndex={0}
            title={`Click to filter by ${label}`}
          >
            <div className="stat-card-top">
              <span className="stat-label">{label}</span>
              <div className="stat-icon-wrapper">
                <Icon size={18} />
              </div>
            </div>
            <div className="stat-count-row">
              <span className="stat-count">{count}</span>
              <span className="stat-unit">units</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsOverview;
