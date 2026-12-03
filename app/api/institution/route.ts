import { NextResponse } from "next/server";
// BATCH 3 - Institution check. DB connection in next step.
// DEMO ONLY: "DEMO" passes. Real DB check replaces this before Gate 3.
export async function POST(req: Request){
 const { name } = await req.json();
 if(!name) return NextResponse.json({status:"FAIL",message:"Institution required"});
 if(name.toUpperCase()==="DEMO") return NextResponse.json({status:"VERIFIED",message:"Demo Institution verified. Proceed."});
 return NextResponse.json({status:"PENDING",message:"Institution not found. Request verification."});
}
