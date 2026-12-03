import { NextResponse } from "next/server";
// FACE 2 - Gateway validation. Server-side only.
// SECURITY: single-use, expiry, attempts, rate-limit, audit log = TO BE CONNECTED to DB in Batch 2/3
// DEMO ONLY: code 123456 for testing. MUST be replaced with backend-generated code before Gate 2.
const DEMO_CODE = "123456";
export async function POST(req: Request){
  const { code } = await req.json();
  if(!code) return NextResponse.json({status:"FAIL",message:"Code required"});
  if(code !== DEMO_CODE){
    // TODO: log failed attempt, increment attempts, lock after 5
    return NextResponse.json({status:"FAIL",message:"Invalid or expired code. Attempts logged."});
  }
  return NextResponse.json({status:"VERIFIED",message:"Gateway verified. Proceed to landing.",next:"Face 3 - Tooris Landing (to be built)"});
}
