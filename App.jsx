import React, { useContext } from "react";
import Header from "./components/Header";
import InputPanel from "./components/InputPanel";
import ResultsPanel from "./components/ResultsPanel";
import { AppContext } from "./context/AppContext";

export default function App() {
  const { state } = useContext(AppContext);

  return (
    <div className={`app-root ${state.darkMode ? "dark" : "light"}`}>
      <Header />
      <main className="container">
        <InputPanel />
        <ResultsPanel />
      </main>
      <footer className="footer">
        <small>Lexora — A Product Of Qura Browser  · No login · Only for Indians User</small>
      </footer>
    </div>
  );
}
