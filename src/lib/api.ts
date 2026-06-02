/**
 * API client — talks to the CareerOS Express backend.
 * Override the base via VITE_API_URL when needed.
 */
const BASE =
  (import.meta as any).env?.VITE_API_URL ??
  "https://offerpath-pro.onrender.com";

export const apiBase = BASE;

function authHeader(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const token = localStorage.getItem("careeros_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function api<T = any>(path: string, init: RequestInit = {}): Promise<T> {
  const isForm = init.body instanceof FormData;
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      ...(isForm ? {} : { "Content-Type": "application/json" }),
      ...authHeader(),
      ...(init.headers ?? {}),
    },
  });
  if (!res.ok) {
    let msg = `${res.status}`;
    try {
      const j = await res.json();
      msg = j.error || j.message || msg;
    } catch {
      try { msg = (await res.text()) || msg; } catch { /* ignore */ }
    }
    throw new Error(msg);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

/** Normalize Mongo `_id` → `id`. */
export function norm<T extends Record<string, any>>(doc: T): T & { id: string } {
  if (!doc) return doc as any;
  const { _id, __v, ...rest } = doc as any;
  return { id: _id?.toString?.() ?? _id ?? rest.id, ...rest };
}

export const normList = <T extends Record<string, any>>(items: T[] = []) =>
  items.map(norm);
