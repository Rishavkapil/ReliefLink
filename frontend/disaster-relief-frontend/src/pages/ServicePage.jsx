// src/pages/ServicePage.jsx
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useRequests } from "../context/RequestsContext";

const SERVICE_LABELS = {
  food: "Food Service",
  shelter: "Shelter Service",
  medical: "Medical Service",
};

export default function ServicePage({ mode }) {
  const { serviceType } = useParams(); // "food" | "shelter" | "medical"
  const { user } = useAuth();
  const {
    getRequests,
    addRequest,
    acceptRequest,
    shelters,
    volunteerShelters,
    addShelterOffer,
  } = useRequests();

  const title = SERVICE_LABELS[serviceType] || "Service";
  const isVictimView = mode === "victim";
  const isFoodOrMedical =
    serviceType === "food" || serviceType === "medical";

  const [form, setForm] = useState({ description: "", location: "" });

  // NEW: form for volunteer shelter/homestay offers
  const [shelterForm, setShelterForm] = useState({
    name: "",
    address: "",
    capacity: "",
    notes: "",
  });

  const requests = isFoodOrMedical ? getRequests(serviceType) : [];

  // Victim creates food / medical request
  const handleCreate = (e) => {
    e.preventDefault();
    if (!isFoodOrMedical) return;

    addRequest(serviceType, {
      description: form.description,
      location: form.location,
      victimName: user?.name || "Victim",
    });
    setForm({ description: "", location: "" });
  };

  // Volunteer accepts food / medical request
  const handleAccept = (id) => {
    acceptRequest(serviceType, id, user?.name || "Volunteer");
  };

  // Volunteer offers a shelter / homestay
  const handleShelterOffer = (e) => {
    e.preventDefault();
    if (!shelterForm.address || !shelterForm.capacity) return;

    addShelterOffer({
      name:
        shelterForm.name ||
        `${user?.name || "Volunteer"}'s Shelter / Homestay`,
      address: shelterForm.address,
      capacity: shelterForm.capacity,
      hostName: user?.name || "Volunteer",
      notes: shelterForm.notes,
    });

    setShelterForm({
      name: "",
      address: "",
      capacity: "",
      notes: "",
    });
  };

  const statusChipClass = (status) => {
    if (status === "open") return "chip chip-open";
    if (status === "assigned") return "chip chip-assigned";
    return "chip chip-completed";
  };

  const actionLabel =
    serviceType === "food" ? "Help / Donate" : "Offer Medical Help";

  return (
    <div className="app-shell">
      <h2 className="page-title">{title}</h2>
      <p className="page-subtitle">
        {serviceType === "shelter" && isVictimView
          ? "View official shelters and volunteer homestays that can host you."
          : serviceType === "shelter" && !isVictimView
          ? "Offer your home or space as a temporary shelter for victims."
          : isVictimView
          ? "Create a help request. Volunteers will see it and respond."
          : "Review victim requests and respond to the ones you can help with."}
      </p>

      {/* Victim: create food / medical requests */}
      {isVictimView && isFoodOrMedical && (
        <div style={{ marginTop: "1.25rem", maxWidth: "560px" }}>
          <div className="form-card">
            <form className="form-grid" onSubmit={handleCreate}>
              <textarea
                className="input"
                placeholder="Describe your situation / what you need"
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
                required
              />
              <input
                className="input"
                placeholder="Location (area, city)"
                value={form.location}
                onChange={(e) =>
                  setForm((f) => ({ ...f, location: e.target.value }))
                }
                required
              />
              <button className="btn-primary" type="submit">
                Submit request
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Volunteer: offer shelter / homestay */}
      {serviceType === "shelter" && !isVictimView && (
        <div style={{ marginTop: "1.5rem", maxWidth: "640px" }}>
          <div className="form-card">
            <h3 style={{ marginTop: 0, marginBottom: "0.75rem" }}>
              Offer shelter / homestay
            </h3>
            <form className="form-grid" onSubmit={handleShelterOffer}>
              <input
                className="input"
                placeholder="Shelter name (optional)"
                value={shelterForm.name}
                onChange={(e) =>
                  setShelterForm((f) => ({ ...f, name: e.target.value }))
                }
              />
              <input
                className="input"
                placeholder="Address / location"
                value={shelterForm.address}
                onChange={(e) =>
                  setShelterForm((f) => ({ ...f, address: e.target.value }))
                }
                required
              />
              <input
                className="input"
                placeholder="Max people you can host"
                type="number"
                min="1"
                value={shelterForm.capacity}
                onChange={(e) =>
                  setShelterForm((f) => ({ ...f, capacity: e.target.value }))
                }
                required
              />
              <textarea
                className="input"
                placeholder="Notes (family only, women/children, pets allowed, etc.)"
                value={shelterForm.notes}
                onChange={(e) =>
                  setShelterForm((f) => ({ ...f, notes: e.target.value }))
                }
              />
              <button className="btn-primary" type="submit">
                Publish shelter offer
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Official shelters */}
      {serviceType === "shelter" && (
        <>
          <h3 style={{ marginTop: "1.75rem", marginBottom: "0.4rem" }}>
            Official shelters
          </h3>
          <div className="request-list">
            {shelters.map((shelter) => (
              <div key={shelter.id} className="request-card">
                <div className="request-header">
                  <span>{shelter.name}</span>
                  <span className="chip chip-open">
                    {shelter.occupied}/{shelter.capacity} occupied
                  </span>
                </div>
                <div className="request-meta">Address: {shelter.address}</div>
              </div>
            ))}
          </div>

          {/* Volunteer homestays visible to BOTH victims & volunteers */}
          {volunteerShelters.length > 0 && (
            <>
              <h3
                style={{
                  marginTop: "1.5rem",
                  marginBottom: "0.4rem",
                }}
              >
                Volunteer homestays & host shelters
              </h3>
              <div className="request-list">
                {volunteerShelters.map((offer) => (
                  <div key={offer.id} className="request-card">
                    <div className="request-header">
                      <span>{offer.name}</span>
                      <span className="chip chip-assigned">
                        Host: {offer.hostName}
                      </span>
                    </div>
                    <div className="request-meta">
                      Address: {offer.address} • Capacity: {offer.capacity}{" "}
                      people
                    </div>
                    {offer.notes && (
                      <div
                        style={{
                          fontSize: "0.85rem",
                          marginTop: "0.35rem",
                        }}
                      >
                        Notes: {offer.notes}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </>
      )}

      {/* Food / Medical requests list (same as before) */}
      {isFoodOrMedical && (
        <>
          <h3 style={{ marginTop: "1.75rem", marginBottom: "0.4rem" }}>
            Victim requests
          </h3>
          {requests.length === 0 && (
            <p className="page-subtitle">No requests yet.</p>
          )}

          <div className="request-list">
            {requests.map((req) => (
              <div key={req.id} className="request-card">
                <div className="request-header">
                  <span>From: {req.victimName}</span>
                  <span className={statusChipClass(req.status)}>
                    {req.status.toUpperCase()}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: "0.9rem",
                    marginTop: "0.45rem",
                  }}
                >
                  {req.description}
                </div>
                <div className="request-meta">
                  Location: {req.location}
                  {req.volunteerName && ` • Volunteer: ${req.volunteerName}`}
                </div>

                {!isVictimView && req.status === "open" && (
                  <div className="request-footer">
                    <button
                      className="btn-primary"
                      type="button"
                      onClick={() => handleAccept(req.id)}
                    >
                      {actionLabel}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
