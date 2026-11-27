import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Thermometer, Zap, CheckCircle2, ChevronRight, Loader2 } from "lucide-react";
import StatusBadge from "./StatusBadge";
import { acknowledgeFault, selectMachine } from "../features/machines/machineSlice";

export const MachineCard = ({ machine }) => {
  const dispatch = useDispatch();
  const acknowledgingId = useSelector((state) => state.machines.acknowledgingId);

  const isAcknowledging = acknowledgingId === machine.id;
  const isFault = machine.status === "fault";

  const handleCardClick = () => {
    dispatch(selectMachine(machine.id));
  };

  const handleAcknowledge = (e) => {
    e.stopPropagation(); // Don't trigger modal opening
    dispatch(acknowledgeFault(machine.id));
  };

  // Warning thresholds for visual telemetry cues
  const isHighTemp = machine.temperature >= 80;
  const isHighVib = machine.vibration >= 5.0;

  return (
    <div
      className={`machine-card ${isFault ? "card-fault-glow" : ""}`}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && handleCardClick()}
    >
      {/* Top Header: ID & Status */}
      <div className="card-header">
        <div className="machine-id-tag">
          <span className="id-label">ID</span>
          <span className="id-value">{machine.id}</span>
        </div>
        <StatusBadge status={machine.status} />
      </div>

      {/* Machine Name */}
      <div className="card-title-section">
        <h3 className="machine-name">{machine.name}</h3>
      </div>

      {/* Telemetry Metrics */}
      <div className="telemetry-grid">
        {/* Temperature metric */}
        <div className={`metric-box ${isHighTemp ? "metric-warn" : ""}`}>
          <div className="metric-header">
            <Thermometer size={16} className="metric-icon" />
            <span className="metric-label">Temperature</span>
          </div>
          <div className="metric-value-row">
            <span className="metric-number">{machine.temperature}</span>
            <span className="metric-unit">°C</span>
          </div>
          <div className="metric-bar-bg">
            <div
              className={`metric-bar-fill ${isHighTemp ? "bar-danger" : "bar-normal"}`}
              style={{ width: `${Math.min(machine.temperature, 100)}%` }}
            />
          </div>
        </div>

        {/* Vibration metric */}
        <div className={`metric-box ${isHighVib ? "metric-warn" : ""}`}>
          <div className="metric-header">
            <Zap size={16} className="metric-icon" />
            <span className="metric-label">Vibration</span>
          </div>
          <div className="metric-value-row">
            <span className="metric-number">{machine.vibration}</span>
            <span className="metric-unit">mm/s</span>
          </div>
          <div className="metric-bar-bg">
            <div
              className={`metric-bar-fill ${isHighVib ? "bar-danger" : "bar-normal"}`}
              style={{ width: `${Math.min((machine.vibration / 10) * 100, 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Card Footer: Acknowledge Fault Button or View Details Indicator */}
      <div className="card-footer">
        {isFault ? (
          <button
            type="button"
            className="btn-ack-fault"
            onClick={handleAcknowledge}
            disabled={isAcknowledging}
          >
            {isAcknowledging ? (
              <>
                <Loader2 size={15} className="spinner" />
                <span>Acknowledging...</span>
              </>
            ) : (
              <>
                <CheckCircle2 size={15} />
                <span>Acknowledge Fault</span>
              </>
            )}
          </button>
        ) : (
          <div className="view-details-hint">
            <span>View Details</span>
            <ChevronRight size={14} />
          </div>
        )}
      </div>
    </div>
  );
};

export default MachineCard;
