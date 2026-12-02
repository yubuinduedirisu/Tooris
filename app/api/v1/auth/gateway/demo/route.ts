import { NextResponse } from "next/server";
// DEMO ONLY - PROD: DELETE THIS FILE. Code must be sent via WhatsApp / approved channel, never via API.
export async function POST() {
  // For demo we re-generate a code that the gateway page can display - in prod this endpoint must not exist
  const { randomInt } = await import("crypto");
  const code = randomInt(100000, 999999).toString();
  const cryptoMod = await import("crypto");
  const hash = cryptoMod.createHash("sha256").update(code).digest("hex");
  // @ts-ignore
  globalThis.__gatewayCodes = globalThis.__gatewayCodes || {};
  // @ts-ignore
  globalThis.__gatewayCodes["latest"] = { hash, expires: Date.now() + 10 * 60 * 1000, used: false, attempts: 0 };
  return NextResponse.json({ code });
}
