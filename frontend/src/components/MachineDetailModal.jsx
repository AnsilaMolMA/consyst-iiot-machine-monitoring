import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  X,
  Thermometer,
  Zap,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Cpu,
  Loader2
} from "lucide-react";
import StatusBadge from "./StatusBadge";
import {
  clearSelectedMachine,
  acknowledgeFault
} from "../features/machines/machineSlice";

export const MachineDetailModal = () => {
  const dispatch = useDispatch();
  const selectedMachineId = useSelector((state) => state.machines.selectedMachineId);
  const machine = useSelector((state) =>
    state.machines.items.find((m) => m.id === selectedMachineId)
  );
  const acknowledgingId = useSelector((state) => state.machines.acknowledgingId);

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        dispatch(clearSelectedMachine());
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [dispatch]);

  if (!selectedMachineId || !machine) return null;

  const isAcknowledging = acknowledgingId === machine.id;
  const isFault = machine.status === "fault";

  // Format timestamp nicely
  const formatDate = (isoString) => {
    try {
      const d = new Date(isoString);
      return {
        local: d.toLocaleString(),
        utc: d.toUTCString()
      };
    } catch {
      return { local: isoString, utc: isoString };
    }
  };

  const dates = formatDate(machine.lastUpdated);

  const handleAcknowledge = () => {
    dispatch(acknowledgeFault(machine.id));
  };

  return (
    <div
      className="modal-backdrop"
      onClick={() => dispatch(clearSelectedMachine())}
    >
      <div
        className="modal-container"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-title-group">
            <div className="modal-badge-row">
              <span className="modal-machine-id">{machine.id}</span>
              <StatusBadge status={machine.status} size="large" />
            </div>
            <h2 className="modal-machine-name">{machine.name}</h2>
          </div>
          <button
            type="button"
            className="btn-modal-close"
            onClick={() => dispatch(clearSelectedMachine())}
            aria-label="Close details"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          {/* Fault Alert Banner if fault */}
          {isFault && (
            <div className="fault-alert-banner">
              <AlertTriangle size={20} className="alert-banner-icon" />
              <div className="alert-banner-content">
                <h4>Active Fault Condition Detected</h4>
                <p>
                  IoT sensors reported critical status. Acknowledge this fault to mark the machine as idle for maintenance.
                </p>
              </div>
            </div>
          )}

          {/* Telemetry Cards */}
          <div className="detail-telemetry-grid">
            {/* Temperature */}
            <div className="detail-metric-card">
              <div className="metric-header">
                <div className="metric-icon-circle temp-circle">
                  <Thermometer size={20} />
                </div>
                <div>
                  <span className="metric-label">Core Temperature</span>
                  <p className="metric-desc">Continuous thermal sensor</p>
                </div>
              </div>
              <div className="detail-metric-value">
                <span className="val-large">{machine.temperature}</span>
                <span className="val-unit">°C</span>
              </div>
              <div className="metric-status-text">
                {machine.temperature >= 80 ? (
                  <span className="text-danger">⚠️ Exceeds safe threshold (80°C)</span>
                ) : (
                  <span className="text-success">✓ Normal operating range</span>
                )}
              </div>
            </div>

            {/* Vibration */}
            <div className="detail-metric-card">
              <div className="metric-header">
                <div className="metric-icon-circle vib-circle">
                  <Zap size={20} />
                </div>
                <div>
                  <span className="metric-label">Vibration Intensity</span>
                  <p className="metric-desc">Triaxial accelerometer</p>
                </div>
              </div>
              <div className="detail-metric-value">
                <span className="val-large">{machine.vibration}</span>
                <span className="val-unit">mm/s</span>
              </div>
              <div className="metric-status-text">
                {machine.vibration >= 5.0 ? (
                  <span className="text-danger">⚠️ High harmonic vibration (&gt;5 mm/s)</span>
                ) : (
                  <span className="text-success">✓ Normal velocity spectrum</span>
                )}
              </div>
            </div>
          </div>

          {/* System Metadata Section */}
          <div className="metadata-section">
            <h4 className="section-title">Telemetry & System Information</h4>
            <div className="meta-list">
              <div className="meta-row">
                <span className="meta-label">
                  <Cpu size={15} /> Machine Identifier
                </span>
                <span className="meta-value mono">{machine.id}</span>
              </div>
              <div className="meta-row">
                <span className="meta-label">
                  <Clock size={15} /> Last Sensor Report (Local)
                </span>
                <span className="meta-value">{dates.local}</span>
              </div>
              <div className="meta-row">
                <span className="meta-label">
                  <Clock size={15} /> Last Sensor Report (UTC)
                </span>
                <span className="meta-value mono">{dates.utc}</span>
              </div>
              <div className="meta-row">
                <span className="meta-label">Raw Timestamp</span>
                <span className="meta-value mono">{machine.lastUpdated}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="modal-footer">
          {isFault ? (
            <button
              type="button"
              className="btn-ack-fault-large"
              onClick={handleAcknowledge}
              disabled={isAcknowledging}
            >
              {isAcknowledging ? (
                <>
                  <Loader2 size={18} className="spinner" />
                  <span>Acknowledging Fault via REST API...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 size={18} />
                  <span>Acknowledge Fault (Set to Idle)</span>
                </>
              )}
            </button>
          ) : (
            <div className="footer-status-msg">
              <CheckCircle2 size={16} className="text-success" />
              <span>Machine operating normally. No active faults to acknowledge.</span>
            </div>
          )}

          <button
            type="button"
            className="btn-secondary"
            onClick={() => dispatch(clearSelectedMachine())}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default MachineDetailModal;
