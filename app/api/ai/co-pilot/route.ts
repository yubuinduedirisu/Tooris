import { NextResponse } from "next/server"; import { cookies } from "next/headers";
export async function POST(req:Request){
 const uid=cookies().get("tooris_user")?.value; if(!uid) return NextResponse.json({error:"Unauthorized"},{status:401});
 const {task,courseId}=await req.json(); return NextResponse.json({coPilot:`Teacher Co-Pilot for "${task}" [Course:${courseId}]: 1) Lesson plan 2) Quiz (5 Qs) 3) Rubric 4) Parent note`,future:"F1",ready:true}); }
export async function GET(){return NextResponse.json({future:"F1 Teacher Co-Pilot",status:"ACTIVE"})}
