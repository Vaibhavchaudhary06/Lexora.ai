import React, { useContext } from "react";
import Toggle from "./Toggle";
import { AppContext } from "../context/AppContext";

export default function Header() {
  const { state } = useContext(AppContext);
  return (
    <header className="header">
      <div className="logo">
        <div className="mark">L</div>
        <div>
          <div>Lexora</div>
          <div style={{ fontSize: ".8rem", opacity: .8 }}>Reading & Research Assistant</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        <div className="small">Product Qura Browser</div>
        <Toggle />
      </div>
    </header>
  );
}
