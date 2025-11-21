import React from "react";
import ServiceCard from "../components/ServiceCard";

export default function VictimDashboard() {
  return (
    <div className="app-shell">
      <h2 className="page-title">Victim Dashboard</h2>
      <p className="page-subtitle">
        Request help for essentials. Volunteers nearby will be notified and can
        respond.
      </p>

      <div className="card-grid">
        <ServiceCard
          label="Food Service"
          serviceType="food"
          basePath="/victim"
        />
        <ServiceCard
          label="Shelter Service"
          serviceType="shelter"
          basePath="/victim"
        />
        <ServiceCard
          label="Medical Service"
          serviceType="medical"
          basePath="/victim"
        />
      </div>
    </div>
  );
}
