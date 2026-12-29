// Browser calls to Perch's Supabase project. The key is the public, publishable one.
const URL_BASE = "https://yjswczufgaiyapcdwrvx.supabase.co";
const KEY = "sb_publishable_cZN3SmBb0DnWO_1tj9UPDg_Ef8JSOwe";
const headers = { "Content-Type": "application/json", apikey: KEY, Authorization: `Bearer ${KEY}` };

export async function sendForm(kind: "contact" | "family", data: Record<string, string | undefined>) {
  const r = await fetch(`${URL_BASE}/functions/v1/site-form`, { method: "POST", headers, body: JSON.stringify({ kind, ...data }) });
  const out = await r.json().catch(() => ({}));
  if (!r.ok || !out.ok) throw new Error(out.error || "We couldn't send that. Please try again.");
}

export async function unlockPage<T>(key: string, password: string): Promise<T | null> {
  const r = await fetch(`${URL_BASE}/rest/v1/rpc/site_unlock`, { method: "POST", headers, body: JSON.stringify({ p_key: key, p_password: password }) });
  if (!r.ok) throw new Error("unlock failed");
  return (await r.json()) as T | null;
}
