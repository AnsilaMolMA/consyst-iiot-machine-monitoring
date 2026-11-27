import React from "react";
import { useDispatch } from "react-redux";
import { AlertCircle, RefreshCw, Loader2 } from "lucide-react";
import { fetchMachines, clearError } from "../features/machines/machineSlice";

export const LoadingState = () => {
  return (
    <div className="loading-container">
      <div className="loading-radar">
        <Loader2 size={40} className="spinner" />
      </div>
      <h3 className="loading-title">Connecting to Factory Telemetry Bus...</h3>
      <p className="loading-desc">Fetching live sensor streams from Node.js backend</p>
    </div>
  );
};

export const ErrorBanner = ({ message }) => {
  const dispatch = useDispatch();

  return (
    <div className="error-banner">
      <div className="error-left">
        <AlertCircle size={22} className="error-icon" />
        <div>
          <h4 className="error-heading">API Communication Error</h4>
          <p className="error-message">{message}</p>
        </div>
      </div>
      <div className="error-actions">
        <button
          type="button"
          className="btn-retry"
          onClick={() => dispatch(fetchMachines())}
        >
          <RefreshCw size={15} />
          <span>Retry</span>
        </button>
        <button
          type="button"
          className="btn-dismiss"
          onClick={() => dispatch(clearError())}
          title="Dismiss alert"
        >
          ✕
        </button>
      </div>
    </div>
  );
};
