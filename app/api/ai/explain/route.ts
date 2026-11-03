import { NextResponse } from "next/server"; import { cookies } from "next/headers"; import { prisma } from "@/lib/prisma";
export async function POST(req:Request){
 const uid=cookies().get("tooris_user")?.value; if(!uid) return NextResponse.json({error:"Unauthorized"},{status:401});
 const {prompt,level}=await req.json(); const response=`Misunderstanding detected: "${prompt}" -> Simplified for ${level||"BEGINNER"}: Think of it like... [child-safe example].`;
 const log=await prisma.aiInteraction.create({data:{userId:uid,type:"EXPLANATION",prompt,response,level}}); return NextResponse.json({explanation:response,misunderstandingDetected:true,id:log.id}); }
export async function GET(){return NextResponse.json({future:"F1 Explain"})}
