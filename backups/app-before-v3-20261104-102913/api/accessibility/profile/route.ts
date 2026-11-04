import { NextResponse } from "next/server";
export async function GET(){ return NextResponse.json({status:"ACTIVE", path:""}); }
export async function POST(req:Request){ const b=await req.json().catch(()=>(app/api/accessibility/profile/route.ts)); return NextResponse.json({success:true, data:b}); }
