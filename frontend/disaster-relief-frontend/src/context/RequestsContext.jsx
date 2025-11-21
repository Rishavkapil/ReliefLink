// src/context/RequestsContext.jsx
import React, { createContext, useContext, useState } from "react";

const RequestsContext = createContext(null);

// Static official shelters
const INITIAL_SHELTERS = [
  {
    id: 1,
    name: "Central City Relief Camp",
    address: "City Stadium, Sector 21",
    capacity: 200,
    occupied: 145,
  },
  {
    id: 2,
    name: "Community Hall Shelter",
    address: "Community Hall, Near Bus Stand",
    capacity: 120,
    occupied: 88,
  },
  {
    id: 3,
    name: "School Ground Tent City",
    address: "Govt. High School Ground",
    capacity: 300,
    occupied: 260,
  },
];

export const RequestsProvider = ({ children }) => {
  const [foodRequests, setFoodRequests] = useState([]);
  const [medicalRequests, setMedicalRequests] = useState([]);

  // NEW: shelters offered by volunteers (homestays, rooms, PG, etc.)
  const [volunteerShelters, setVolunteerShelters] = useState([]);

  const addRequest = (serviceType, payload) => {
    const base = {
      id: Date.now(),
      status: "open",
      volunteerName: null,
      ...payload, // description, location, victimName
    };

    if (serviceType === "food") {
      setFoodRequests((prev) => [base, ...prev]);
    } else if (serviceType === "medical") {
      setMedicalRequests((prev) => [base, ...prev]);
    }
  };

  const acceptRequest = (serviceType, id, volunteerName) => {
    const updateList = (list) =>
      list.map((r) =>
        r.id === id ? { ...r, status: "assigned", volunteerName } : r
      );

    if (serviceType === "food") {
      setFoodRequests((prev) => updateList(prev));
    } else if (serviceType === "medical") {
      setMedicalRequests((prev) => updateList(prev));
    }
  };

  const getRequests = (serviceType) => {
    if (serviceType === "food") return foodRequests;
    if (serviceType === "medical") return medicalRequests;
    return [];
  };

  // NEW: allow volunteers to offer shelter / homestay
  const addShelterOffer = (payload) => {
    const offer = {
      id: Date.now(),
      ...payload, // name, address, capacity, hostName, notes
    };
    setVolunteerShelters((prev) => [offer, ...prev]);
  };

  return (
    <RequestsContext.Provider
      value={{
        getRequests,
        addRequest,
        acceptRequest,
        shelters: INITIAL_SHELTERS,
        volunteerShelters,
        addShelterOffer,
      }}
    >
      {children}
    </RequestsContext.Provider>
  );
};

export const useRequests = () => useContext(RequestsContext);
