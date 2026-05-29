/**
 * API client — point to your Express backend by setting VITE_API_URL.
 * If unset, the app runs entirely on mock Redux state.
 */
const BASE = (import.meta as any).env?.VITE_API_URL ?? "";

export const apiEnabled = Boolean(BASE);

export async function api<T = unknown>(path: string, init: RequestInit = {}): Promise<T> {
  if (!apiEnabled) throw new Error("API not configured (set VITE_API_URL)");
  const token = typeof window !== "undefined" ? localStorage.getItem("careeros_token") : null;
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init.headers ?? {}),
    },
  });
  if (!res.ok) throw new Error(`API ${res.status}: ${await res.text()}`);
  return res.json();
}
