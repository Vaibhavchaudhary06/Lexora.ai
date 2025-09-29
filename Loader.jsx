import React from "react";

export default function Loader({ small = false }) {
  return (
    <div className="loader" style={{ fontSize: small ? ".9rem" : "1rem" }}>
      <div className="spinner" aria-hidden="true"></div>
      <div>{small ? "Working..." : "Processing..."}</div>
    </div>
  );
}
