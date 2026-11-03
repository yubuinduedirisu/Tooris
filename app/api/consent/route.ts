import { NextResponse } from "next/server"; import { prisma } from "@/lib/prisma"; import { cookies } from "next/headers";
export async function POST(req:Request){
 try{
  const cs=cookies(); const cv=cs.get("tooris_user")?.value; if(!cv) return NextResponse.json({ok:false,msg:"Login required"},{status:401});
  let cur:any; try{cur=JSON.parse(decodeURIComponent(cv))}catch{cur=JSON.parse(cv)}
  const body=await req.json(); const ageNum=parseInt(body.age);
  if(!ageNum) return NextResponse.json({ok:false,msg:"Enter valid age"});
  if(!body.consent) return NextResponse.json({ok:false,msg:"Consent required"});
  const child=ageNum<18; if(child&&!body.guardianEmail) return NextResponse.json({ok:false,msg:"Child protection: Guardian email required"});
  const updated=await prisma.user.update({where:{id:cur.id},data:{age:ageNum,isChild:child,consentGiven:true,guardianEmail:body.guardianEmail||null}});
  await prisma.consentLog.create({data:{userId:cur.id,type:child?"CHILD_CONSENT":"ADULT_CONSENT",given:true}});
  return NextResponse.json({ok:true,user:updated});
 }catch(e:any){return NextResponse.json({ok:false,msg:e.message})}
}
