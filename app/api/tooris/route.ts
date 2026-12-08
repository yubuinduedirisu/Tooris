import { NextResponse } from "next/server";
import { isOwner } from "@/app/lib/tooris-governance";
export async function POST(req:Request){
  const b=await req.json().catch(()=>({}));
  if(b.action==="page1_verify"){
    if(isOwner(b.admission||"",b.registration||"")) return NextResponse.json({ok:true,owner:true,message:"OWNER 001 VERIFIED"});
    if(!b.admission||!b.registration) return NextResponse.json({ok:false,error:"Admission + Registration NOT found - No access",redirect_in_seconds:60});
    return NextResponse.json({ok:true,code:"CODE-"+Math.floor(100000+Math.random()*900000),directive:"Go to Face 2 - Hit directed area"});
  }
  if(b.action==="face2_verify") return NextResponse.json({ok:true,message:"Face 2 Verified - Grant to Face 3"});
  return NextResponse.json({ok:true,flow:"FACE1 -> FACE2 -> FACE3"});
}
