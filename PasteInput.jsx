import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function PasteInput() {
  const { state, dispatch } = useContext(AppContext);
  return (
    <>
      <textarea
        className="input-area"
        placeholder="Paste text here (or drop text). Keep it under ~100k characters for demo."
        value={state.inputText}
        onChange={(e) => dispatch({ type: "SET_INPUT_TEXT", payload: e.target.value })}
      />
      <div style={{ marginTop: ".6rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div className="small">Quick: try pasting a news article or essay.</div>
        <div className="small">Chars: {state.inputText.length}</div>
      </div>
    </>
  );
}
