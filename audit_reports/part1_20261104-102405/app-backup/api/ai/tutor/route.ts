import { NextResponse } from "next/server"; import { cookies } from "next/headers"; import { prisma } from "@/lib/prisma";
export async function POST(req:Request){
 const c=await cookies(); const uid=c.get("tooris_user")?.value; if(!uid) return NextResponse.json({error:"Unauthorized"},{status:401});
 const {prompt,courseId,subject}=await req.json(); const response=`Tutor[${subject||"General"}]: ${prompt} -> Step by step explained.`;
 const log=await prisma.aiInteraction.create({data:{userId:uid,courseId,type:"TUTOR_CHAT",prompt,response,subject}});
 await prisma.auditLog.create({data:{actorId:uid,action:"AI_TUTOR",target:courseId}});
 return NextResponse.json({response:log.response});
}
export async function GET(){return NextResponse.json({future:"F1 Tutor",status:"ACTIVE"})}
