import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function getUserFromCookie(req: Request){
  try{
    const c = req.headers.get("cookie")||"";
    const m = c.match(/tooris_user=([^;]+)/);
    if(!m) return null;
    return JSON.parse(decodeURIComponent(m[1]));
  }catch{ return null; }
}

export async function POST(req: Request){
  const user = getUserFromCookie(req);
  if(!user) return NextResponse.json({error:"Not authenticated F1"}, {status:401});
  if(user.role !== "SUPREME_AUTHORITY"){
    await prisma.securityEvent.create({
      data:{
        type:"UNAUTHORIZED_COURSE_CREATE",
        severity:"MEDIUM",
        userId:user.id,
        description:`Role ${user.role} tried create course F2`,
        ipAddress:"127.0.0.1",
        blocked:true
      }
    }).catch(()=>{});
    return NextResponse.json({error:"SUPREME_AUTHORITY only F2"}, {status:403});
  }
  const body = await req.json();
  const course = await prisma.course.create({data:{title:body.title||"New Course", isChildSafe:true}});
  return NextResponse.json(course);
}

export async function GET(){
  return NextResponse.json({ok:true, msg:"Courses route exists F2"});
}
