import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Factory, Radio, ShieldAlert } from "lucide-react";

export const Header = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const items = useSelector((state) => state.machines.items);
  const faultCount = items.filter((m) => m.status === "fault").length;

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="app-header">
      <div className="header-container">
        {/* Brand / Logo */}
        <div className="brand-group">
          <div className="brand-icon-box">
            <Factory size={22} className="brand-icon" />
          </div>
          <div>
            <h1 className="brand-title">Consyst IIoT</h1>
            <p className="brand-subtitle">Industrial Machine Monitoring Dashboard</p>
          </div>
        </div>

        {/* Right Info: Live Telemetry Indicator & Clock */}
        <div className="header-meta">
          {faultCount > 0 && (
            <div className="header-fault-alert">
              <ShieldAlert size={16} />
              <span>{faultCount} Fault Active</span>
            </div>
          )}

          <div className="live-status-pill">
            <span className="live-dot pulse"></span>
            <Radio size={14} className="live-icon" />
            <span className="live-text">GATEWAY ONLINE (5000)</span>
          </div>

          <div className="header-clock">
            <span className="clock-label">LOCAL</span>
            <span className="clock-time">{time}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
