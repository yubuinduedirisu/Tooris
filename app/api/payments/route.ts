import { NextResponse } from "next/server";
import { createPayment } from "@/lib/payments";
export async function POST(req: Request){
 const { payerId, receiverId, amount, purpose } = await req.json();
 if(!payerId || !amount) return NextResponse.json({error:"payerId + amount required"},{status:400});
 const p = createPayment(payerId, receiverId||"tooris", amount, purpose||"subscription");
 if(!p) return NextResponse.json({error:"Invalid payment"},{status:400});
 return NextResponse.json({success:true, payment:p, checkoutUrl:`https://paystack.com/pay/${p.id}`, message:"Mock checkout - plug Paystack key in .env to go live"});
}
export async function GET(){ return NextResponse.json({success:true, message:"Payments API live"}); }
