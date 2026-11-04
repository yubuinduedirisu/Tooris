import { NextResponse } from "next/server"; import { cookies } from "next/headers";
export async function POST(req:Request){ const c=await cookies(); const uid=c.get("tooris_user")?.value; if(!uid) return NextResponse.json({error:"Unauthorized"},{status:401}); const {task}=await req.json(); return NextResponse.json({coPilot:`Co-Pilot for ${task}: lesson+quiz+rubric`}); }
export async function GET(){return NextResponse.json({future:"F1 Co-Pilot"})}
