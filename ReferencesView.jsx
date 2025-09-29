import React from "react";

export default function ReferencesView({ data }) {
  if (!data || !data.length) return <div>No references suggested.</div>;
  return (
    <div>
      <h4>Suggested References</h4>
      <ol style={{ marginTop: ".6rem" }}>
        {data.map((r, i) => (
          <li key={i} style={{ marginBottom: ".5rem" }}>
            {r.link ? (<a href={r.link} target="_blank" rel="noreferrer">{r.title || r.link}</a>) : <span>{r.title || r.query || "Suggested search"}</span>}
            {r.query ? <div className="small">Search: <code>{r.query}</code></div> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
