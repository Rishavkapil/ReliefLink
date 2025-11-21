import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", name: "", role: "victim" });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email.endsWith("@gmail.com")) {
      setError("Email must be a Gmail address (end with @gmail.com).");
      return;
    }

    setError("");
    login({ name: form.name || "User", role: form.role });
  };

  return (
    <div className="app-shell">
      <div className="auth-layout">
        <div className="form-card">
          <h2 className="page-title">Welcome back</h2>
          <p className="page-subtitle">
            Sign in as a victim or volunteer to access your dashboard.
          </p>

          <form className="form-grid" onSubmit={handleSubmit}>
            <input
              className="input"
              placeholder="Full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <input
              className="input"
              placeholder="Email address"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
            <select
              className="input"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            >
              <option value="victim">Victim</option>
              <option value="volunteer">Volunteer</option>
            </select>

            {error && (
              <div
                style={{
                  fontSize: "0.8rem",
                  color: "#f97373",
                  marginTop: "0.2rem",
                }}
              >
                {error}
              </div>
            )}

            <button className="btn-primary" type="submit">
              Continue
            </button>
          </form>

          <p
            style={{
              marginTop: "0.9rem",
              fontSize: "0.85rem",
              color: "var(--text-muted)",
            }}
          >
            New here?{" "}
            <Link className="link" to="/signup">
              Create an account
            </Link>
          </p>
        </div>

        <div className="auth-hero">
          <img src="/images/auth-hero.jpg" alt="Disaster relief" />
          <div className="auth-hero-overlay" />
          <div className="auth-hero-content">
            <div>
              <div className="badge">
                <span className="badge-dot" />
                Live crisis support
              </div>
              <h3 className="hero-title" style={{ marginTop: "0.75rem" }}>
                Connecting victims with volunteers in minutes.
              </h3>
            </div>
            <p className="hero-stat">
              Coordinate food, shelter, and medical support in one unified
              platform.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
