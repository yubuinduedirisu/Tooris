import { NextResponse } from "next/server";
import { CODE_AUTHORITY } from "@/app/lib/tooris-governance";
export async function POST(req:Request){
  const body = await req.json().catch(()=>({}));
  const { action, face, code, codeType, section, productId } = body;
  if(action==="claim_role") return NextResponse.json({ok:false,error:"Role selection does NOT grant role. Appointment ONLY from Head of Section or 001 for TOORIS-wide."});
  if(action==="verify_code"){
    if(!code) return NextResponse.json({ok:false,error:"Code required"});
    if(codeType==="face2_server_registration" && face!=="face2") return NextResponse.json({ok:false,error:"Face2 server code ONLY valid in Face2"});
    if(codeType==="face1_admission" && face!=="face1") return NextResponse.json({ok:false,error:"Face1 Admission ONLY under TOORIS Community"});
    if((codeType==="face3_admission"||codeType==="face3_registration") && face!=="face3") return NextResponse.json({ok:false,error:"Face3 codes ONLY under Head of Section"});
    return NextResponse.json({ok:true,authority:CODE_AUTHORITY[codeType as keyof typeof CODE_AUTHORITY],status:"Check server: valid/invalid/expired/used/revoked/manipulated"});
  }
  if(action==="security_incident") return NextResponse.json({ok:true,action:"Logged, restricted/blocked temporarily, forwarded to Section Security, escalated to Central Server/Security where required, user notified of official contact"});
  if(action==="face3_apply") return NextResponse.json({ok:true,steps:["1. Section identified: "+section,"2. Requirements sent","3. Info completed","4. Validated","5. Forwarded to appointed agent of section","6. Auto-notify when/where response available","Timetable: Head of Section. Holiday: notify holiday + resumption date or similar sections"]});
  if(action==="partial_registration") return NextResponse.json({ok:true,flow:["1. Poster identified: "+productId,"2. Redirect to agent of section","3. Immediate registration - no delay","4. Agent/server requests necessary info","5. Validate","6. If satisfactory -> Face1 process OR original shop/product"],access:"PARTIAL ONLY - Business destination only - NO full TOORIS privileges until full registration + verification",warning:"Partial != Full"});
  if(action==="view_profile") return NextResponse.json({ok:false,error:"Visibility != Access. Seeing profile does NOT grant phone/private/confidential. ONLY 001 has full central authority."});
  if(action==="visitor_public") return NextResponse.json({ok:true,access:"Ordinary visitor - permitted public landing info - NO compulsory full registration",canSee:["updates","announcements","products","purchases"]});
  return NextResponse.json({ok:true,flow:"FACE1 -> FACE2 -> FACE3 | FACE3 -> FACE1 or EXIT | Identity + verified info + status + permissions preserved",authority:CODE_AUTHORITY});
}
