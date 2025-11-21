import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth() || {};

  return (
    <header className="navbar">
      <div className="nav-inner">
        <div className="brand">
          <div className="brand-logo" />
          <span>ReliefLink</span>
        </div>

        <nav className="nav-links">
          {!user && (
            <>
              <Link to="/login" className="nav-link">
                Login
              </Link>
              <Link to="/signup" className="nav-link">
                Sign Up
              </Link>
            </>
          )}

          {user && (
            <>
              {user.role === "victim" && (
                <Link to="/victim" className="nav-link">
                  Victim Dashboard
                </Link>
              )}
              {user.role === "volunteer" && (
                <Link to="/volunteer" className="nav-link">
                  Volunteer Dashboard
                </Link>
              )}

              <span className="nav-user">Hi, {user.name}</span>
              <button className="btn-outline" onClick={logout}>
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
