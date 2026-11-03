import { NextResponse } from "next/server"; import { prisma } from "@/lib/prisma"; import { getCurrentUser, isSecurity } from "@/lib/auth";
export async function POST(){const cur=await getCurrentUser(); if(!cur||!isSecurity(cur.role)) return NextResponse.json({ok:false},{status:403}); await prisma.accessCode.deleteMany({where:{expiresAt:{lt:new Date()}}}); return NextResponse.json({ok:true})}
