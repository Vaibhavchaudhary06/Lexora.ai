import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Toggle() {
  const { state, dispatch } = useContext(AppContext);
  return (
    <button
      className="btn secondary"
      onClick={() => dispatch({ type: "TOGGLE_DARK" })}
      aria-pressed={state.darkMode}
      title="Toggle dark mode"
    >
      {state.darkMode ? "Dark" : "Light"}
    </button>
  );
}
