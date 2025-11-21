import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { RequestsProvider } from "./context/RequestsContext";

import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import VictimDashboard from "./pages/VictimDashboard";
import VolunteerDashboard from "./pages/VolunteerDashboard";
import ServicePage from "./pages/ServicePage";

function ProtectedRoute({ children, allowedRoles }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <RequestsProvider>
        <Navbar />
        {/* pages themselves use .app-shell */}
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Victim side */}
          <Route
            path="/victim"
            element={
              <ProtectedRoute allowedRoles={["victim"]}>
                <VictimDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/victim/:serviceType"
            element={
              <ProtectedRoute allowedRoles={["victim"]}>
                <ServicePage mode="victim" />
              </ProtectedRoute>
            }
          />

          {/* Volunteer side */}
          <Route
            path="/volunteer"
            element={
              <ProtectedRoute allowedRoles={["volunteer"]}>
                <VolunteerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/volunteer/:serviceType"
            element={
              <ProtectedRoute allowedRoles={["volunteer"]}>
                <ServicePage mode="volunteer" />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<h2>404 - Not Found</h2>} />
        </Routes>
      </RequestsProvider>
    </AuthProvider>
  );
}
