import { NextResponse } from "next/server"; import { cookies } from "next/headers"; import { prisma } from "@/lib/prisma";
export async function POST(req:Request){
 const uid=cookies().get("tooris_user")?.value; if(!uid) return NextResponse.json({error:"Unauthorized"},{status:401});
 const {courseId,subject}=await req.json(); if(!courseId) return NextResponse.json({error:"courseId required"},{status:400});
 const path=await prisma.learningPath.upsert({where:{userId_courseId:{userId:uid,courseId}},update:{progress:{increment:0.1},updatedAt:new Date()},create:{userId:uid,courseId,progress:0.1,adaptiveLevel:1, strengths:"[]", weaknesses:"[]"}});
 return NextResponse.json({practice:`Adaptive practice for ${subject}: Q1... Q2... Q3... (Level ${path.adaptiveLevel})`,path}); }
export async function GET(){return NextResponse.json({future:"F1 Practice"})}
