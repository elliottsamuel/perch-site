import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254),
  message: z.string().trim().max(5000).optional(),
});

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const request = getRequest();
    const address = request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const bytes = new TextEncoder().encode(`perch-contact:${address}`);
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    const originHash = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count, error: countError } = await supabaseAdmin.from("contact_submissions")
      .select("id", { head: true, count: "exact" })
      .eq("origin_hash", originHash)
      .gte("created_at", since);
    if (countError) throw new Error("We couldn't send your message. Please try again.");
    if ((count ?? 0) >= 5) throw new Error("Too many messages right now. Please try again later.");
    const { data: row, error } = await supabaseAdmin.from("contact_submissions").insert({
      name: data.name,
      email: data.email,
      message: data.message || null,
      origin_hash: originHash,
    }).select("id").single();
    if (error || !row) throw new Error("We couldn't send your message. Please try again.");
    const { sendTemplateEmail } = await import("@/lib/email-templates/send-email");
    const recipients = ["elliottlemberger@gmail.com", "christina.cha@gmail.com"];
    await Promise.all(recipients.map(async (to) => {
      try {
        await sendTemplateEmail("contact-notification", to, {
          templateData: { name: data.name, email: data.email, message: data.message || "" },
          idempotencyKey: `contact-notification-${row.id}-${to}`,
          replyTo: data.email,
        });
      } catch (sendError) {
        console.error("Contact notification email failed", to, sendError);
      }
    }));
    return { success: true };
  });