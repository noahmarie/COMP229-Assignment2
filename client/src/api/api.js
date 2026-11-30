// One place that talks to the Express backend.
// Set VITE_API_URL in client/.env if your server is not on port 3000.
const BASE = import.meta.env.VITE_API_URL || "http://localhost:3000";
const KEY = "portfolio_session";

export const getSession = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY));
  } catch {
    return null;
  }
};
export const saveSession = (session) =>
  localStorage.setItem(KEY, JSON.stringify(session));
export const clearSession = () => localStorage.removeItem(KEY);

export async function request(path, { method = "GET", body } = {}) {
  const session = getSession();
  const headers = { "Content-Type": "application/json" };
  if (session?.token) headers.Authorization = `Bearer ${session.token}`;

  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Cannot reach the server. Is it running?");
  }

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    // Expired/invalid token on a protected call -> sign the user out locally
    if (res.status === 401 && session?.token && !path.startsWith("/auth/")) {
      window.dispatchEvent(new Event("auth-expired"));
    }
    const err = new Error(data.error || data.message || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}
