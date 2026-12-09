import { NextResponse } from "next/server";
const USERS: any[] = [{ login: "owner@tooris.com", password: "owner001", admission: "001", registration: "001" }];
export async function POST(req: Request) {
  const body: any = await req.json();
  // --- BACKEND ENFORCE - AFTER body defined - FIX ONLY ---
  if (body.birthday) {
    const dob: any = new Date(body.birthday);
    const today: any = new Date();
    let serverAge: number = today.getFullYear() - dob.getFullYear();
    const mm: number = today.getMonth() - dob.getMonth();
    if (mm < 0 || (mm === 0 && today.getDate() < dob.getDate())) serverAge--;
    const g: string = String(body.gender || "").toLowerCase();
    const m: string = String(body.marital || "").toLowerCase();
    let need: boolean = false;
    let msg: string = "";
    if (!m.includes("widow")) {
      if (g === "male" && m.includes("single") && serverAge < 17) { need = true; msg = "Male Single Below 17 - Guardian Required"; }
      if (g === "female" && m.includes("single") && serverAge < 27) { need = true; msg = "Female Single Below 27 - Guardian Required"; }
      if (g === "female" && m.includes("married") && serverAge <= 35) { need = true; msg = "Married Woman 35 and Below - Husband Required"; }
    }
    if (need && (!body.approverName || !body.approverPhone)) return NextResponse.json({ ok: false, error: msg + " - Backend blocked" });
    if (body.age && String(serverAge) !== String(body.age)) return NextResponse.json({ ok: false, error: "Backend blocked - Age must match Birthday" });
    if (body.gender && !["male", "female"].includes(g)) return NextResponse.json({ ok: false, error: "Backend blocked - Gender must be Male or Female" });
    if (body.country && (!body.country || !body.state || !body.town)) return NextResponse.json({ ok: false, error: "Backend blocked - Country + State + Town required" });
  }
  // --- ORIGINAL LOGIC - PRESERVED ---
  const errs: any = {};
  const l: string = String(body.login || "").trim().toLowerCase();
  if (body.action === "create_account" && (!body.fullName || body.fullName.trim().length < 3)) errs.fullName = "Incorrect - Full Name 3+ letters";
  if (!l || (!l.includes("@") && !/^[0-9]{10,11}$/.test(l.replace("+234", "").replace(" ", "")))) errs.login = "Incorrect - Email with @ OR Phone";
  if (!body.password || body.password.length < 6) errs.password = "Incorrect - 6+ chars";
  if (!body.admission || !/^[0-9]{3}$/.test(body.admission)) errs.admission = "Incorrect - 3 digits";
  if (!body.registration || !/^[0-9]{3}$/.test(body.registration)) errs.registration = "Incorrect - 3 digits";
  if (Object.keys(errs).length > 0) return NextResponse.json({ ok: false, error: "Fix red boxes", fieldErrors: errs });
  if (body.action === "create_account") {
    USERS.push({ login: l, password: body.password, admission: body.admission, registration: body.registration });
    return NextResponse.json({ ok: true });
  }
  const found: any = USERS.find((u: any) => u.login === l && u.password === body.password && u.admission === body.admission && u.registration === body.registration);
  if (!found) return NextResponse.json({ ok: false, error: "Incorrect - Check Email/Phone + Password + Admission + Registration" });
  return NextResponse.json({ ok: true });
}
