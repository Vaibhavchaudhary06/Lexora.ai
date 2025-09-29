import React, { useContext, useRef } from "react";
import { AppContext } from "../context/AppContext";

export default function FileUpload() {
  const { state, dispatch } = useContext(AppContext);
  const ref = useRef();

  const onPick = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    // Accept PDF and DOCX
    const allowed = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
    if (!allowed.includes(f.type)) {
      dispatch({ type: "SET_ERROR", payload: "Only PDF and DOCX files supported in demo." });
      return;
    }
    dispatch({ type: "SET_FILE", payload: f });
    dispatch({ type: "SET_ERROR", payload: null });
  };

  return (
    <div>
      <div className="file-input">
        <input ref={ref} type="file" onChange={onPick} />
        <div style={{ marginLeft: "auto" }} className="small">{state.file ? state.file.name : "No file chosen"}</div>
      </div>
      <div className="small" style={{ marginTop: ".6rem" }}>Supported: .pdf, .docx — files are uploaded to local backend for processing and deleted after.</div>
    </div>
  );
}
