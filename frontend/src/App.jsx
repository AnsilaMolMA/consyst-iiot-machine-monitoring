import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Header from "./components/Header";
import StatsOverview from "./components/StatsOverview";
import FilterBar from "./components/FilterBar";
import MachineGrid from "./components/MachineGrid";
import MachineDetailModal from "./components/MachineDetailModal";
import { LoadingState, ErrorBanner } from "./components/StateIndicators";
import { fetchMachines } from "./features/machines/machineSlice";
import "./styles/index.css";
import "./styles/dashboard.css";

export function App() {
  const dispatch = useDispatch();
  const { loading, error, items } = useSelector((state) => state.machines);

  // Fetch telemetry on component mount
  useEffect(() => {
    dispatch(fetchMachines());
  }, [dispatch]);

  return (
    <div className="app-wrapper">
      <Header />

      <main className="main-content">
        {/* Error notification if API fails */}
        {error && <ErrorBanner message={error} />}

        {/* Global Factory Telemetry KPIs */}
        <StatsOverview />

        {/* Search & Status Filters */}
        <FilterBar />

        {/* Dynamic State View: Loading or Machine Cards Grid */}
        {loading && items.length === 0 ? (
          <LoadingState />
        ) : (
          <MachineGrid />
        )}

        {/* Machine Telemetry Inspection Modal */}
        <MachineDetailModal />
      </main>
    </div>
  );
}

export default App;
