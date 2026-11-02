import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(40).regex(/^[0-9+().\-\s]*$/, "Please enter a valid phone number").optional(),
  preferredMethod: z.enum(["Email", "Phone"]).optional(),
  preferredTime: z.enum(["Morning", "Afternoon", "Evening"]).optional(),
}).refine((d) => !d.phone || (d.preferredMethod && d.preferredTime), { message: "Please choose a preferred method and time" });

export const FAMILY_NOTIFY = ["elliottlemberger@gmail.com", "cc@sadariwellness.com"];

export const submitFamilyInterest = createServerFn({ method: "POST" })
  .inputValidator((input) => schema.parse(input))
  .handler(async ({ data }) => {
    const request = getRequest();
    const address = request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`perch-family:${address}`));
    const originHash = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count, error: countError } = await supabaseAdmin.from("family_interest")
      .select("id", { head: true, count: "exact" }).eq("origin_hash", originHash).gte("created_at", since);
    if (countError) throw new Error("We couldn't send your details. Please try again.");
    if ((count ?? 0) >= 5) throw new Error("Too many submissions right now. Please try again later.");
    const { data: row, error } = await supabaseAdmin.from("family_interest").insert({
      name: data.name, email: data.email, phone: data.phone || null, preferred_method: (data.phone && data.preferredMethod) || null, preferred_time: (data.phone && data.preferredTime) || null, origin_hash: originHash,
    }).select("id").single();
    if (error || !row) throw new Error("We couldn't send your details. Please try again.");
    const { sendTemplateEmail } = await import("@/lib/email-templates/send-email");
    await Promise.all(FAMILY_NOTIFY.map(async (to) => {
      try {
        await sendTemplateEmail("family-interest-notification", to, {
          templateData: { name: data.name, email: data.email, phone: data.phone || "", method: data.phone ? data.preferredMethod : "Email", time: data.phone ? data.preferredTime : "" },
          idempotencyKey: `family-interest-${row.id}-${to}`,
          replyTo: data.email,
        });
      } catch (e) {
        console.error("Family interest email failed", to, e);
      }
    }));
    return { success: true };
  });
