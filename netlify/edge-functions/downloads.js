// Cinemora Global Real-Time APK Download Counter (Netlify Edge + Netlify Blobs)
import { getStore } from "https://esm.sh/@netlify/blobs@8.1.0";

const BASE_DOWNLOADS = 35;
const KEY = "apk_downloads_v1";

export default async function handler(request) {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store, no-cache, must-revalidate",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  };

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers });
  }

  let current = BASE_DOWNLOADS;
  try {
    const store = getStore("cinemora-metrics");
    const raw = await store.get(KEY);
    const parsed = Number(raw);
    if (Number.isFinite(parsed) && parsed >= BASE_DOWNLOADS) {
      current = Math.floor(parsed);
    }

    if (request.method === "POST") {
      current = Math.max(BASE_DOWNLOADS, current) + 1;
      await store.set(KEY, String(current));
    } else if (raw === null) {
      await store.set(KEY, String(BASE_DOWNLOADS));
    }
  } catch (_) {
    // Graceful fallback keeps base floor 35 without failing request
  }

  return new Response(JSON.stringify({ downloads: current }), { status: 200, headers });
}
