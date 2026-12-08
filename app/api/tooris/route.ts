import { NextResponse } from "next/server";
import { CODE_AUTHORITY, isOwner, checkAll, REDIRECT_SECONDS, COUNTRY_CODES, STATES } from "@/app/lib/tooris-governance";
export async function POST(req:Request){
  const body=await req.json().catch(()=>({}));
  const {action,admission,registration,face,code,codeType,section}=body;
  if(action==="verify_owner"||action==="verify_code"){
    if(isOwner(admission||code||"",registration||code||"")) return NextResponse.json({ok:true,owner:true,role:"001",message:"OWNER 001 VERIFIED - Admission 001 / Registration 001 - Allow Entry",next:"go-way"});
  }
  if(action==="submit_form"||action==="verify_code"||action==="check_age"||action==="check_all"){
    const c=checkAll(body);
    const codesMatch=!!(admission&&registration);
    if(c.errors.length>0 && !codesMatch) return NextResponse.json({ok:false,errors:c.errors,flags:c.flags,redirect_in_seconds:REDIRECT_SECONDS});
    return NextResponse.json({ok:true,allow:codesMatch,message:"MUST Checked - Permission GRANTED if Admission + Registration match",check:c,countryCodes:COUNTRY_CODES,states:STATES,redirect_in_seconds:REDIRECT_SECONDS});
  }
  if(action==="get_states") return NextResponse.json({ok:true,states:STATES[body.country]||[],phone_code:COUNTRY_CODES[body.country]||""});
  if(action==="claim_role") return NextResponse.json({ok:false,error:"Role selection does NOT grant role. Appointment ONLY from Head of Section or 001."});
  if(action==="face3_apply") return NextResponse.json({ok:true,steps:["1. Section: "+section,"2. Requirements sent","3. Validated","4. Forwarded to appointed agent","5. Auto-notify","Timetable: Head of Section"]});
  if(action==="partial_registration") return NextResponse.json({ok:true,access:"PARTIAL ONLY - Business destination only - NO full privileges"});
  if(action==="view_profile") return NextResponse.json({ok:false,error:"Visibility != Access. ONLY 001 has full central authority."});
  if(action==="visitor_public") return NextResponse.json({ok:true,access:"Ordinary visitor - permitted public landing info"});
  return NextResponse.json({ok:true,flow:"FACE1 -> FACE2 -> FACE3",authority:CODE_AUTHORITY,redirect_in_seconds:REDIRECT_SECONDS});
}
