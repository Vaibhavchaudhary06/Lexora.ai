// src/services/api.js
const BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

async function handleResponse(res) {
  const contentType = res.headers.get("content-type") || "";
  const data = contentType.includes("application/json") ? await res.json() : await res.text();
  return { ok: res.ok, status: res.status, data };
}

export async function processText(text, options = {}) {
  const res = await fetch(`${BASE}/api/v1/process/text`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, options })
  });
  return handleResponse(res);
}

export async function processFile(file, options = {}) {
  const form = new FormData();
  form.append("file", file);
  form.append("options", JSON.stringify(options || {}));

  const res = await fetch(`${BASE}/api/v1/process/file`, {
    method: "POST", // <-- yaha PATCH ki jagah POST
    body: form,
    // NOTE: Content-Type mat set karo, browser khud karega
  });
  return handleResponse(res);
}


export async function processYouTube(url, options = {}) {
  const res = await fetch(`${BASE}/api/v1/process/youtube`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url, options })
  });
  return handleResponse(res);
}
