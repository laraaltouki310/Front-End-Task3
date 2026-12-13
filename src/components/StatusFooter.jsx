import React from "react";

export default function StatusFooter({ apiStatus, lastSynced }) {
  return (
    <footer className="status-footer">
      <span className="status-dot" />
      <span className="status-text">
        API Status: <strong>{apiStatus.state}</strong> • {apiStatus.message}
      </span>
      {lastSynced && <span className="sync-time">({lastSynced})</span>}
    </footer>
  );
}