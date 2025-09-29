// src/components/InputPanel.jsx
import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import PasteInput from "./PasteInput";
import FileUpload from "./FileUpload";
import YouTubeInput from "./YouTubeInput";
import { processText, processFile, processYouTube } from "../services/api";
import Loader from "./Loader";

export default function InputPanel() {
  const { state, dispatch } = useContext(AppContext);

  const normalizeResponse = (res) => {
    // res = { ok, status, data }
    // backend returns { ok: true, data: { ... } }
    // but handle both shapes gracefully
    if (!res) return null;
    let payload = res.data;
    if (!payload) return null;
    // unwrap nested { data: {...} } if present
    if (payload && typeof payload === "object" && "data" in payload) {
      return payload.data;
    }
    return payload;
  };

  const extractErrorMessage = (res, err) => {
    // given fetch wrapper result or caught exception, produce human message
    if (res && res.data) {
      const d = res.data;
      if (typeof d === "string") return d;
      if (d && d.error) return d.error;
      if (d && d.message) return d.message;
    }
    if (err) {
      if (err.message) return err.message;
      return String(err);
    }
    return "Server error";
  };

  const onProcess = async () => {
    dispatch({ type: "SET_LOADING", payload: true });
    dispatch({ type: "SET_RESULT", payload: null });
    dispatch({ type: "SET_ERROR", payload: null });

    try {
      let res = null;

      if (state.inputType === "paste") {
        if (!state.inputText || !state.inputText.trim()) throw new Error("No text provided");
        res = await processText(state.inputText, { keywords: 8 });

      } else if (state.inputType === "file") {
        if (!state.file) throw new Error("No file selected");
        res = await processFile(state.file, { keywords: 8 });

      } else if (state.inputType === "youtube") {
        if (!state.youtubeUrl || !state.youtubeUrl.trim()) throw new Error("No YouTube URL provided");
        res = await processYouTube(state.youtubeUrl, { keywords: 8 });
      }

      // Debug: log raw response (remove in production)
      // console.log("API raw response:", res);

      if (!res || !res.ok) {
        const msg = extractErrorMessage(res, null);
        throw new Error(msg || "Server error");
      }

      const payload = normalizeResponse(res);
      if (!payload) {
        throw new Error("Empty response from server");
      }

      dispatch({ type: "SET_RESULT", payload });
    } catch (err) {
      // err may be Error or string
      const message = err && err.message ? err.message : String(err);
      dispatch({ type: "SET_ERROR", payload: message });
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  const onClear = () => dispatch({ type: "CLEAR" });

  return (
    <aside className="left-panel">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: ".6rem" }}>
        <div style={{ fontWeight: 700 }}>Input</div>
        <div className="small">Choose how to provide content</div>
      </div>

      <div className="tabs" role="tablist" aria-label="Input types">
        <div className={`tab ${state.inputType === "paste" ? "active" : ""}`} onClick={() => dispatch({ type: "SET_INPUT_TYPE", payload: "paste" })}>Paste Text</div>
        <div className={`tab ${state.inputType === "file" ? "active" : ""}`} onClick={() => dispatch({ type: "SET_INPUT_TYPE", payload: "file" })}>Upload File</div>
        <div className={`tab ${state.inputType === "youtube" ? "active" : ""}`} onClick={() => dispatch({ type: "SET_INPUT_TYPE", payload: "youtube" })}>YouTube Link</div>
      </div>

      {state.inputType === "paste" && <PasteInput />}
      {state.inputType === "file" && <FileUpload />}
      {state.inputType === "youtube" && <YouTubeInput />}

      <div className="controls" style={{ marginTop: ".9rem" }}>
        <button
          className="btn primary"
          onClick={onProcess}
          disabled={state.loading || (state.inputType === "paste" && !state.inputText?.trim()) || (state.inputType === "file" && !state.file) || (state.inputType === "youtube" && !state.youtubeUrl?.trim())}
        >
          {state.loading ? <Loader small /> : "Process"}
        </button>
        <button className="btn secondary" onClick={onClear}>Clear</button>
        <div style={{ marginLeft: "auto", fontSize: ".85rem", opacity: .8 }}>
          {state.error ? <span style={{ color: "crimson" }}>{state.error}</span> : null}
        </div>
      </div>
    </aside>
  );
}

