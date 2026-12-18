import { type ApiRequestBodyType } from "../types/ApiRequestBodyType";

// In development requests go to "/api" (proxied by Vite to the local server).
// In production the URL comes from VITE_API_URL (see .env.production).
const API_URL: string = import.meta.env.VITE_API_URL || "/api";

export async function fetchGptResponse(apiRequestBody: ApiRequestBodyType) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(apiRequestBody),
  });

  if (!response.ok) {
    const details = await response.text().catch(() => "");
    console.error("API error:", response.status, details);
    throw new Error(`Error response from API: ${response.status} ${details}`);
  }

  return response.json();
}
