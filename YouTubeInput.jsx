import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function YouTubeInput() {
  const { state, dispatch } = useContext(AppContext);

  return (
    <div>
      <input
        className="input-area"
        style={{ minHeight: "48px" }}
        placeholder="Paste a YouTube URL (https://www.youtube.com/watch?v=...)"
        value={state.youtubeUrl}
        onChange={(e) => dispatch({ type: "SET_YOUTUBE", payload: e.target.value })}
      />
      <div className="small" style={{ marginTop: ".6rem" }}>
        The backend will attempt to download audio using yt-dlp and transcribe it. If ffmpeg or transcription is not available, a placeholder transcript will be returned.
      </div>
    </div>
  );
}
