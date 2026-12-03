import { NextResponse } from "next/server";
export async function POST(req: Request){
 const body = await req.json().catch(()=>({}));
 console.log("Webhook:", body.event || "unknown");
 return NextResponse.json({success:true, received: body.event || "test"});
}
