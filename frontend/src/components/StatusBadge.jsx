import React from "react";
import { Activity, AlertTriangle, PauseCircle } from "lucide-react";

export const StatusBadge = ({ status, size = "normal" }) => {
  const normalizedStatus = (status || "").toLowerCase();

  const config = {
    running: {
      label: "RUNNING",
      className: "status-badge status-running",
      Icon: Activity
    },
    idle: {
      label: "IDLE",
      className: "status-badge status-idle",
      Icon: PauseCircle
    },
    fault: {
      label: "FAULT",
      className: "status-badge status-fault",
      Icon: AlertTriangle
    }
  }[normalizedStatus] || {
    label: normalizedStatus.toUpperCase(),
    className: "status-badge status-idle",
    Icon: PauseCircle
  };

  const { label, className, Icon } = config;

  return (
    <span className={`${className} ${size === "large" ? "badge-large" : ""}`}>
      <span className="status-dot"></span>
      <Icon className="badge-icon" size={size === "large" ? 16 : 13} />
      <span>{label}</span>
    </span>
  );
};

export default StatusBadge;
