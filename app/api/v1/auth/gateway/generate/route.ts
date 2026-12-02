import { NextResponse } from "next/server";
import crypto from "crypto";
// DEMO in-memory store - PROD: store only SHA-256 hash in DB with expiry + tx binding + used=false
// @ts-ignore
globalThis.__gatewayCodes = globalThis.__gatewayCodes || {};
export async function POST(req: Request) {
  const code = crypto.randomInt(100000, 999999).toString();
  const hash = crypto.createHash("sha256").update(code).digest("hex");
  // @ts-ignore
  globalThis.__gatewayCodes["latest"] = { hash, expires: Date.now() + 10 * 60 * 1000, used: false, attempts: 0 };
  console.log("[GATEWAY] Generated code hash:", hash, "expiry 10min");
  return NextResponse.json({ ok: true });
}
