import { createServerFn } from "@tanstack/react-start";
import { useSession } from "@tanstack/react-start/server";
import { createHash, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { getBriefingContent } from "./updates-content.server";
import { getPilotContent } from "./pilot-content.server";
import { getSponsorshipContent } from "./sponsorship-content.server";
import { setResponseHeader } from "@tanstack/react-start/server";

async function gateSession() {
  const password = process.env['SESSION_SECRET'];
  if (!password) throw new Error("Updates session is not configured");
  return useSession<{ unlocked?: boolean }>({
    password,
    name: "perch-updates-gate",
    maxAge: 60 * 60 * 24 * 7,
    cookie: { httpOnly: true, secure: true, sameSite: "none", partitioned: true, path: "/" },
  });
}

export const unlockUpdates = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ password: z.string().max(200) }).parse(data))
  .handler(async ({ data }) => {
    const expected = process.env['SITE_PASSWORD'];
    if (!expected) throw new Error("Updates password is not configured");
    const matches = timingSafeEqual(
      createHash("sha256").update(data.password).digest(),
      createHash("sha256").update(expected).digest(),
    );
    if (!matches) return { ok: false };
    const session = await gateSession();
    await session.update({ unlocked: true });
    return { ok: true };
  });

export const getUpdates = createServerFn({ method: "GET" }).handler(async () => {
  const session = await gateSession();
  if (!session.data.unlocked) return null;
  return getBriefingContent();
});

export const getPilot = createServerFn({ method: "GET" }).handler(async () => {
  setResponseHeader("Cache-Control", "private, no-store");
  const session = await gateSession();
  if (!session.data.unlocked) return null;
  return getPilotContent();
});

export const getSponsorship = createServerFn({ method: "GET" }).handler(async () => {
  setResponseHeader("Cache-Control", "private, no-store");
  const session = await gateSession();
  if (!session.data.unlocked) return null;
  return getSponsorshipContent();
});

export const lockBriefing = createServerFn({ method: "POST" }).handler(async () => {
  const session = await gateSession();
  await session.clear();
  return { ok: true };
});