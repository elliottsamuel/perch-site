import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { TAKE5_QUESTIONS } from "./take5-questions";

import { take5Reflection } from "./take5-support";

const answer = z.string().max(8000).default("");
const answers = z.object({ whoYouCareFor: answer, experience: answer, overlooked: answer, hardWay: answer, easier: answer });
const ids = z.object({ id: z.string().uuid().optional(), token: z.string().uuid().optional() });
export const TAKE5_NOTIFY = ["elliottlemberger@gmail.com", "cc@sadariwellness.com"];

function columns(a: z.infer<typeof answers>) {
  return { who_you_care_for: a.whoYouCareFor || null, experience: a.experience || null, overlooked: a.overlooked || null, hard_way: a.hardWay || null, easier: a.easier || null, updated_at: new Date().toISOString() };
}

async function originHash() {
  const r = getRequest();
  const ip = r.headers.get("cf-connecting-ip") || r.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`perch-take5:${ip}`));
  return Array.from(new Uint8Array(d), (b) => b.toString(16).padStart(2, "0")).join("");
}

async function upsert(input: { id?: string | undefined; token?: string | undefined; answers: z.infer<typeof answers> }, extra: Record<string, unknown> = {}) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  if (input.id && input.token) {
    const { data, error } = await supabaseAdmin.from("take5_responses").update({ ...columns(input.answers), ...extra })
      .eq("id", input.id).eq("edit_token", input.token).is("completed_at", null).select("id, edit_token").maybeSingle();
    if (error) throw new Error("We couldn't save your answers. Please try again.");
    if (data) return { id: data.id, token: data.edit_token };
  }
  const hash = await originHash();
  const since = new Date(Date.now() - 3600_000).toISOString();
  const { count } = await supabaseAdmin.from("take5_responses").select("id", { head: true, count: "exact" }).eq("origin_hash", hash).gte("created_at", since);
  if ((count ?? 0) >= 10) throw new Error("Too many submissions right now. Please try again later.");
  const { data, error } = await supabaseAdmin.from("take5_responses").insert({ ...columns(input.answers), ...extra, origin_hash: hash }).select("id, edit_token").single();
  if (error || !data) throw new Error("We couldn't save your answers. Please try again.");
  return { id: data.id, token: data.edit_token };
}

export const saveTake5Progress = createServerFn({ method: "POST" })
  .inputValidator((i) => ids.extend({ answers }).parse(i))
  .handler(async ({ data }) => upsert(data));

async function askModel(instructions: string, input: string) {
  const { generateResponse } = await import("@lovable.dev/ai-gateway");
  const res = await generateResponse({ model: "openai/gpt-6-astra", instructions, input });
  const out = (res as { output?: Array<{ type: string; content?: Array<{ type: string; text?: string }> }> }).output ?? [];
  return out.flatMap((o) => (o.type === "message" ? o.content ?? [] : [])).filter((c) => c.type === "output_text").map((c) => c.text ?? "").join("").trim();
}

export const reflectTake5 = createServerFn({ method: "POST" })
  .inputValidator((i) => z.object({ step: z.number().int().min(0).max(4), answer: z.string().trim().min(1).max(8000) }).parse(i))
  .handler(async ({ data }) => take5Reflection(data.step, data.answer) ?? { kind: "reflection" as const, text: "Thank you for sharing that." });

export const polishTake5Speech = createServerFn({ method: "POST" })
  .inputValidator((i) => z.object({ text: z.string().trim().min(1).max(8000) }).parse(i))
  .handler(async ({ data }) => {
    try {
      const out = await askModel("Lightly clean up this dictated text: fix grammar, punctuation, capitalization and remove filler words (um, uh, like, you know) and stumbles. Keep the speaker's words, meaning and voice. Do not add anything. Reply with only the cleaned text.", data.text);
      return { text: out || data.text };
    } catch {
      return { text: data.text };
    }
  });

const finishSchema = ids.extend({
  answers,
  stayConnected: z.boolean(),
  wantsCopy: z.boolean(),
  name: z.string().trim().max(120).optional(),
  email: z.string().trim().email().max(254).optional(),
  phone: z.string().trim().max(40).regex(/^[0-9+().\-\s]*$/, "Please enter a valid phone number").optional(),
  preferredMethod: z.enum(["Email", "Text", "Call"]).optional(),
  preferredTime: z.enum(["Morning", "Afternoon", "Evening"]).optional(),
}).refine((d) => !d.stayConnected || (d.name && d.email && d.preferredMethod && d.preferredTime), { message: "Please complete your contact details" })
  .refine((d) => !d.wantsCopy || d.email, { message: "Please add an email for your copy" });

export const finishTake5 = createServerFn({ method: "POST" })
  .inputValidator((i) => finishSchema.parse(i))
  .handler(async ({ data }) => {
    const row = await upsert(data, {
      stay_connected: data.stayConnected, wants_copy: data.wantsCopy, name: data.name || null, email: data.email || null,
      phone: data.phone || null, preferred_method: data.stayConnected ? data.preferredMethod : null, preferred_time: data.stayConnected ? data.preferredTime : null,
      completed_at: new Date().toISOString(),
    });
    const responses = TAKE5_QUESTIONS.map((q) => ({ question: q.label, answer: data.answers[q.key] || "" }));
    const { sendTemplateEmail } = await import("@/lib/email-templates/send-email");
    const sends = TAKE5_NOTIFY.map((to) => sendTemplateEmail("take5-notification", to, {
      templateData: { responses, stayConnected: data.stayConnected, name: data.name, email: data.email, phone: data.phone, method: data.preferredMethod, time: data.preferredTime },
      idempotencyKey: `take5-notify-${row.id}-${to}`, ...(data.email ? { replyTo: data.email } : {}),
    }));
    if (data.wantsCopy && data.email) sends.push(sendTemplateEmail("take5-copy", data.email, { templateData: { responses, name: data.name }, idempotencyKey: `take5-copy-${row.id}` }));
    const results = await Promise.allSettled(sends);
    results.forEach((r) => r.status === "rejected" && console.error("take5 email failed", r.reason));
    return { success: true };
  });
