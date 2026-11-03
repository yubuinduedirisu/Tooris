import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { audit, secEvent } from "@/lib/audit";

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
  // SACGUARDRISS F2 + F3 — require auth
  if(!user){
    await secEvent("GATEWAY_UNAUTH", null, "HIGH", "Unauth gateway verify attempt", true);
    return NextResponse.json({ok:false,msg:"Not authenticated F3"}, {status:401});
  }

  const b = await req.json();
  const code = (b.code || "").trim();
  if(!code) return NextResponse.json({ok:false,msg:"Code required"}, {status:400});

  const rec = await prisma.accessCode.findUnique({where:{code}});
  
  if(!rec){
    await secEvent("INVALID_GATEWAY_CODE", user.id, "MEDIUM", "Invalid "+code, false);
    return NextResponse.json({ok:false,msg:"Invalid"}, {status:404});
  }
  if(rec.status !== "ACTIVE"){
    await secEvent("REUSED_GATEWAY_CODE", user.id, "HIGH", "Reuse "+code, true);
    return NextResponse.json({ok:false,msg:"Used"}, {status:410});
  }
  if(new Date() > rec.expiresAt){
    await secEvent("EXPIRED_GATEWAY_CODE", user.id, "LOW", "Expired "+code, false);
    return NextResponse.json({ok:false,msg:"Expired"}, {status:410});
  }

  await prisma.accessCode.update({
    where:{code},
    data:{status:"USED", usedAt: new Date()}
  });
  
  await audit(user.id, "GATEWAY_VERIFY", "gateway", "Code "+code);
  return NextResponse.json({ok:true, msg:"Verified"});
}
