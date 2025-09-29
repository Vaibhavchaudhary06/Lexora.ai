import React from "react";

export default function KeywordsView({ data }) {
  if (!data || !data.length) return <div>No keywords found.</div>;
  return (
    <div>
      <h4>Top Keywords</h4>
      <div style={{ marginTop: ".6rem" }}>
        {data.map((k, i) => <span key={i} className="keyword-pill">{k}</span>)}
      </div>
    </div>
  );
}
