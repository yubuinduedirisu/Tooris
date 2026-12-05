import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
export async function GET() {
  const payments = await prisma.payment.findMany({ orderBy: { createdAt: "desc" }, take: 50 });
  return NextResponse.json({ success: true, payments });
}
export async function POST(req: NextRequest) {
  const { payerId, receiverId, amount, purpose } = await req.json();
  if (!payerId || !amount) return NextResponse.json({ error: "payerId + amount required" }, { status: 400 });
  const reference = "TOO-" + Date.now();
  let checkoutUrl = `https://paystack.com/pay/${reference}`;
  if (process.env.PAYSTACK_SECRET_KEY) {
    try {
      const r = await fetch("https://api.paystack.co/transaction/initialize", { method: "POST", headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`, "Content-Type": "application/json" }, body: JSON.stringify({ email: "test@tooris.com", amount: Math.round(Number(amount) * 100), reference }) });
      const j: any = await r.json();
      if (j?.data?.authorization_url) checkoutUrl = j.data.authorization_url;
    } catch {}
  }
  const payment = await prisma.payment.create({ data: { payerId, receiverId: receiverId || null, amount: Number(amount), purpose: purpose || "subscription", reference, checkoutUrl, status: "PENDING" } });
  return NextResponse.json({ success: true, payment, checkoutUrl });
}
