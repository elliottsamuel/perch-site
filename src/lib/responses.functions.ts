import { createServerFn } from "@tanstack/react-start";
import { setResponseHeader, useSession } from "@tanstack/react-start/server";
import { createHash, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { shapeResponses, type ResponseRow } from "./responses";

async function gateSession() {
  const password = process.env["SESSION_SECRET"];
  if (!password) throw new Error("Responses session is not configured");
  return useSession<{ unlocked?: boolean }>({
    password,
    name: "perch-responses-gate",
    maxAge: 60 * 60 * 24 * 7,
    cookie: { httpOnly: true, secure: true, sameSite: "none", partitioned: true, path: "/" },
  });
}

export const unlockResponses = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ password: z.string().max(200) }).parse(data))
  .handler(async ({ data }) => {
    const expected = process.env["RESPONSES_PASSWORD"] || process.env["SITE_PASSWORD"];
    if (!expected) throw new Error("Responses password is not configured");
    const matches = timingSafeEqual(
      createHash("sha256").update(data.password).digest(),
      createHash("sha256").update(expected).digest(),
    );
    if (!matches) return { ok: false };
    const session = await gateSession();
    await session.update({ unlocked: true });
    return { ok: true };
  });

const COLUMNS = "id, created_at, completed_at, who_you_care_for, who_you_care_for_summary, experience, overlooked, hard_way, easier, stay_connected, wants_copy, name, email, phone, preferred_method, preferred_time";
const PAGE = 500;

export const getResponses = createServerFn({ method: "GET" }).handler(async () => {
  setResponseHeader("Cache-Control", "private, no-store");
  const session = await gateSession();
  if (!session.data.unlocked) return null;
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const rows: ResponseRow[] = [];
  for (let from = 0; ; ) {
    const { data, error } = await supabaseAdmin.from("take5_responses").select(COLUMNS)
      .order("created_at", { ascending: true }).order("id", { ascending: true }).range(from, from + PAGE - 1);
    if (error) throw new Error("We couldn't load the responses. Please try again.");
    if (!data || data.length === 0) break;
    rows.push(...data);
    from += data.length;
  }
  return shapeResponses(rows);
});
