import React from "react";

export default function TranscriptView({ data }) {
  if (!data) return <div>No transcript available.</div>;
  return (
    <div>
      <h4>Transcript</h4>
      <div style={{ whiteSpace: "pre-wrap", marginTop: ".6rem", fontSize: ".95rem" }}>
        {typeof data === "string" ? data : JSON.stringify(data, null, 2)}
      </div>
    </div>
  );
}
