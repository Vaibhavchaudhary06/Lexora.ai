import React from "react";

export default function SummaryView({ data }) {
  if (!data) return <div>No summary available.</div>;
  return (
    <div>
      <h3 style={{ marginBottom: ".4rem" }}>TL;DR</h3>
      <div className="small" style={{ marginBottom: ".8rem" }}>{data.tldr}</div>

      <h4>Key points</h4>
      <ul className="bullets" aria-label="Summary bullets">
        {data.bullets && data.bullets.length ? data.bullets.map((b, i) => <li key={i} style={{ marginBottom: ".45rem" }}>{b}</li>) : <li>No bullets generated.</li>}
      </ul>
    </div>
  );
}
