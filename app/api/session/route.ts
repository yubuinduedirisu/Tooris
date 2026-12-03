import { NextResponse } from "next/server";
import { isSessionExpired } from "@/lib/session";
export async function POST(req: Request){
 const { lastActive, isAdmin } = await req.json();
 if(isSessionExpired(lastActive || Date.now(), !!isAdmin)){
  return NextResponse.json({status:"EXPIRED",message:"Session expired. Re-verify."});
 }
 return NextResponse.json({status:"ACTIVE",message:"Session active."});
}
