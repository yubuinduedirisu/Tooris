import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
const FILE = path.join(process.cwd(), "docs/TOORIS-001-SERVER-DATA.json");
function readData() {
  try { return JSON.parse(fs.readFileSync(FILE, "utf8")); }
  catch { return { added: [], paused: {} }; }
}
function writeData(d: any) {
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  fs.writeFileSync(FILE, JSON.stringify(d, null, 2));
}
export async function GET() { return NextResponse.json(readData()); }
export async function POST(req: Request) {
  const body = await req.json();
  const d = readData();
  if (body.action === "add") d.added.push(`${body.a} - ${body.b} - ${new Date().toLocaleString()}`);
  if (body.action === "remove") d.added = d.added.filter((x: string) => !x.startsWith(body.a + " -"));
  if (body.action === "pause") d.paused[body.key] = !d.paused[body.key];
  writeData(d);
  return NextResponse.json({ ok: true, data: d });
}
