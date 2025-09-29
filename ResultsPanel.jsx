import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import SummaryView from "./SummaryView";
import KeywordsView from "./KeywordsView";
import ReferencesView from "./ReferencesView";
import TranscriptView from "./TranscriptView";

export default function ResultsPanel() {
  const { state } = useContext(AppContext);
  const [tab, setTab] = useState("summary"); // summary|keywords|refs|transcript

  return (
    <section className="right-panel" aria-live="polite">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: ".5rem" }}>
        <div style={{ fontWeight: 700 }}>Results</div>
        <div className="small">Processed output</div>
      </div>

      <div className="results-tabs" role="tablist">
        <div className={`tab ${tab === "summary" ? "active" : ""}`} onClick={() => setTab("summary")}>Summary</div>
        <div className={`tab ${tab === "keywords" ? "active" : ""}`} onClick={() => setTab("keywords")}>Keywords</div>
        <div className={`tab ${tab === "refs" ? "active" : ""}`} onClick={() => setTab("refs")}>References</div>
        <div className={`tab ${tab === "transcript" ? "active" : ""}`} onClick={() => setTab("transcript")}>Transcript</div>
      </div>

      <div className="panel-body">
        {!state.result && !state.loading && <div className="small">No results yet — press Process after providing input.</div>}
        {state.loading && <div className="small">Processing... please wait</div>}
        {state.result && tab === "summary" && <SummaryView data={state.result.summary} />}
        {state.result && tab === "keywords" && <KeywordsView data={state.result.keywords} />}
        {state.result && tab === "refs" && <ReferencesView data={state.result.references} />}
        {state.result && tab === "transcript" && <TranscriptView data={state.result.transcript} />}
      </div>
    </section>
  );
}
