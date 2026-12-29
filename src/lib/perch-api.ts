// Browser calls to Perch's Supabase project. The key is the public, publishable one.
const URL_BASE = "https://yjswczufgaiyapcdwrvx.supabase.co";
const KEY = "sb_publishable_cZN3SmBb0DnWO_1tj9UPDg_Ef8JSOwe";
const headers = { "Content-Type": "application/json", apikey: KEY, Authorization: `Bearer ${KEY}` };

export async function sendForm(kind: "contact" | "family", data: Record<string, string | undefined>) {
  const r = await fetch(`${URL_BASE}/functions/v1/site-form`, { method: "POST", headers, body: JSON.stringify({ kind, ...data }) });
  const out = await r.json().catch(() => ({}));
  if (!r.ok || !out.ok) throw new Error(out.error || "We couldn't send that. Please try again.");
}


/* ───────────── Accounts (private pages) ───────────── */
// Turn on once Google is set up in Supabase (Authentication → Providers → Google).
export const GOOGLE_SIGN_IN = false;
const SESSION = "perch-session";
type Session = { access_token: string; refresh_token: string; expires_at: number; email?: string | undefined };

function saveSession(s: Session) { try { localStorage.setItem(SESSION, JSON.stringify(s)); } catch { /* private mode */ } }
export function signOut() { try { localStorage.removeItem(SESSION); } catch { /* none */ } }
function fromTokens(t: { access_token: string; refresh_token: string; expires_in: number | string; user?: { email?: string } }): Session {
  return { access_token: t.access_token, refresh_token: t.refresh_token, expires_at: Date.now() + Number(t.expires_in) * 1000, email: t.user?.email };
}

export async function sendSignInCode(email: string) {
  const r = await fetch(`${URL_BASE}/functions/v1/site-signin`, { method: "POST", headers, body: JSON.stringify({ email }) });
  const out = await r.json().catch(() => ({}));
  if (!r.ok || !out.ok) throw new Error(out.error || "We couldn't send a code. Please try again.");
}

export async function verifySignInCode(email: string, code: string) {
  const r = await fetch(`${URL_BASE}/auth/v1/verify`, { method: "POST", headers, body: JSON.stringify({ type: "email", email, token: code.replace(/\s/g, "") }) });
  if (!r.ok) return false;
  saveSession(fromTokens(await r.json()));
  return true;
}

export function googleSignInUrl(returnTo: string) {
  return `${URL_BASE}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(returnTo)}`;
}

/** Picks up a Google sign-in returning in the address bar, and refreshes an expired session. */
async function currentSession(): Promise<Session | null> {
  if (typeof window === "undefined") return null;
  const hash = new URLSearchParams(window.location.hash.slice(1));
  if (hash.get("access_token") && hash.get("refresh_token")) {
    saveSession(fromTokens({ access_token: hash.get("access_token")!, refresh_token: hash.get("refresh_token")!, expires_in: hash.get("expires_in") || 3600 }));
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
  let s: Session | null = null;
  try { s = JSON.parse(localStorage.getItem(SESSION) || "null"); } catch { /* none */ }
  if (!s) return null;
  if (Date.now() < s.expires_at - 60_000) return s;
  const r = await fetch(`${URL_BASE}/auth/v1/token?grant_type=refresh_token`, { method: "POST", headers, body: JSON.stringify({ refresh_token: s.refresh_token }) });
  if (!r.ok) { signOut(); return null; }
  const next = fromTokens(await r.json());
  saveSession(next);
  return next;
}

/** A private page's content, or null when not signed in; "denied" when signed in but not on the members list. */
export async function readPrivate<T>(key: string): Promise<T | null | "denied"> {
  const s = await currentSession();
  if (!s) return null;
  const r = await fetch(`${URL_BASE}/rest/v1/rpc/site_read`, { method: "POST", headers: { ...headers, Authorization: `Bearer ${s.access_token}` }, body: JSON.stringify({ p_key: key }) });
  if (r.status === 401) { signOut(); return null; }
  if (!r.ok) throw new Error("read failed");
  const out = await r.json();
  return out ?? "denied";
}
