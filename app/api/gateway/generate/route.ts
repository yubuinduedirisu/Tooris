import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { audit } from "@/lib/audit";

function getUserFromCookie(){
  try{
    const cs = cookies();
    const val = cs.get("tooris_user")?.value;
    if(!val) return null;
    return JSON.parse(decodeURIComponent(val));
  }catch{ return null; }
}

export async function POST(req: Request){
  const user = getUserFromCookie();
  if(!user || user.role !== "SUPREME_AUTHORITY"){
    return NextResponse.json({ok:false,msg:"Not authorized"}, {status:403});
  }
  const { expiresInHours = 24 } = await req.json().catch(()=>({}));
  const code = "TOORIS-"+Math.random().toString(36).substring(2,8).toUpperCase()+"-"+Date.now().toString().slice(-4);
  const rec = await prisma.accessCode.create({
    data:{
      code,
      status:"ACTIVE",
      expiresAt: new Date(Date.now() + expiresInHours*3600*1000)
    }
  });
  await audit(user.id, "GATEWAY_GENERATE", "gateway", "Generated "+code);
  return NextResponse.json({ok:true, code: rec.code, expiresAt: rec.expiresAt});
}
