import { NextResponse } from "next/server";
import crypto from "crypto";
export async function POST(req: Request) {
  const { code } = await req.json().catch(() => ({}));
  // @ts-ignore
  const store = globalThis.__gatewayCodes?.["latest"];
  if (!store) return NextResponse.json({ ok: false, error: "No active code" }, { status: 400 });
  if (store.used) return NextResponse.json({ ok: false, error: "Code already used" }, { status: 400 });
  if (Date.now() > store.expires) return NextResponse.json({ ok: false, error: "Code expired" }, { status: 400 });
  store.attempts += 1;
  if (store.attempts > 5) return NextResponse.json({ ok: false, error: "Too many attempts" }, { status: 429 });
  const hash = crypto.createHash("sha256").update(String(code)).digest("hex");
  if (hash !== store.hash) { console.log("[GATEWAY] Failed attempt"); return NextResponse.json({ ok: false }, { status: 401 }); }
  store.used = true; // single-use consumed atomically
  return NextResponse.json({ ok: true });
}
