import React from "react";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <header className="top-bar">
      <div className="brand-group">
        <span className="brand-logo">💠</span>
        <h1 className="brand-title">Smart Store Manager</h1>
        <span className="badge-pill">React Hooks Capstone</span>
        <span className="badge-outline">Dashboard</span>
      </div>

      <button
        type="button"
        className={`theme-switch ${darkMode ? "is-dark" : ""}`}
        onClick={toggleTheme}
        aria-label="Toggle Theme"
        title="Toggle Light / Dark Theme"
      >
        <span className="switch-icon">{darkMode ? "🌙" : "☀️"}</span>
        <span className="switch-thumb" />
      </button>
    </header>
  );
}