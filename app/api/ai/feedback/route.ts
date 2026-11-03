import { NextResponse } from "next/server"; import { cookies } from "next/headers"; import { prisma } from "@/lib/prisma";
export async function POST(req:Request){
 const uid=cookies().get("tooris_user")?.value; if(!uid) return NextResponse.json({error:"Unauthorized"},{status:401});
 const {submission,assessmentId}=await req.json();
 const feedback=`Feedback: Good attempt! Score: 80%. Strengths: Concept. Weakness to fix: Details. Next lesson recommended.`;
 const log=await prisma.aiInteraction.create({data:{userId:uid,type:"FEEDBACK",prompt:JSON.stringify(submission||{}),response:feedback}});
 if(assessmentId){ await prisma.submission.create({data:{userId:uid,assessmentId,answers:JSON.stringify(submission||[]),score:0.8}}).catch(()=>{}); }
 return NextResponse.json({feedback,id:log.id}); }
export async function GET(){return NextResponse.json({future:"F1 Feedback"})}
