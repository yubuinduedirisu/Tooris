import { NextResponse } from "next/server"; import { cookies } from "next/headers"; import { prisma } from "@/lib/prisma";
export async function POST(req:Request){
 const uid=cookies().get("tooris_user")?.value; if(!uid) return NextResponse.json({error:"Unauthorized"},{status:401});
 const {prompt,courseId,subject}=await req.json(); if(!prompt) return NextResponse.json({error:"prompt required"},{status:400});
 const user=await prisma.user.findUnique({where:{id:uid}}); if(user?.isChild && /(sex|violence|drugs)/i.test(prompt)){ await prisma.safetyFlag.create({data:{userId:uid,type:"BLOCKED_PROMPT",detail:prompt}}); return NextResponse.json({error:"Child-safe blocked"},{status:403}); }
 const response=`Tutor [${subject||"General"}]: ${prompt} -> Step-by-step: 1) Understand concept 2) Example 3) Practice task. Adaptive level: ${user?.isChild?"Child-safe":"Advanced"}`;
 const log=await prisma.aiInteraction.create({data:{userId:uid,courseId,type:"TUTOR_CHAT",prompt,response,subject}}); await prisma.auditLog.create({data:{actorId:uid,action:"AI_TUTOR",target:courseId,detail:prompt}});
 return NextResponse.json({response:log.response,id:log.id}); }
export async function GET(){return NextResponse.json({future:"F1 Tutor",status:"ACTIVE"})}
