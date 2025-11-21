import React from "react";
import ServiceCard from "../components/ServiceCard";

export default function VolunteerDashboard() {
  return (
    <div className="app-shell">
      <h2 className="page-title">Volunteer Dashboard</h2>
      <p className="page-subtitle">
        Browse open requests across food, shelter, and medical services. Accept
        tasks you can help with.
      </p>

      <div className="card-grid">
        <ServiceCard
          label="Food Service"
          serviceType="food"
          basePath="/volunteer"
        />
        <ServiceCard
          label="Shelter Service"
          serviceType="shelter"
          basePath="/volunteer"
        />
        <ServiceCard
          label="Medical Service"
          serviceType="medical"
          basePath="/volunteer"
        />
      </div>
    </div>
  );
}
