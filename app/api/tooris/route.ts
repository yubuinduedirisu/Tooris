import { NextResponse } from "next/server";
const USERS = [{ login: "owner@tooris.com", phone: "08106086138", password: "owner001", admission: "001", registration: "001" },{ login: "test@tooris.com", phone: "08000000000", password: "test123", admission: "002", registration: "002" },];
export async function POST(req: Request){
const b = await req.json();
if(b.action==="page1_verify"){
const errs:any={};
if(!b.login || (!String(b.login).includes("@") && !/^[0-9]{10,11}$/.test(String(b.login).replace("+234","").replace(" ","")))) errs.login="Incorrect - Email with @ OR Phone 10-11 digits";
if(!b.password || String(b.password).length<6) errs.password="Incorrect - 6+ chars";
if(!b.admission || !/^[0-9]{3}$/.test(String(b.admission))) errs.admission="Incorrect - 3 digits";
if(!b.registration || !/^[0-9]{3}$/.test(String(b.registration))) errs.registration="Incorrect - 3 digits";
if(Object.keys(errs).length>0) return NextResponse.json({ok:false, error:"Fix red boxes - NO access", fieldErrors:errs}, {status:400});
const u = USERS.find((x)=> (x.login===b.login || x.phone===b.login) && x.password===b.password && x.admission===b.admission && x.registration===b.registration);
if(!u){ const byLogin = USERS.find((x)=> x.login===b.login || x.phone===b.login); if(!byLogin) return NextResponse.json({ok:false, error:"Login - Incorrect - Not found on server - NO access", fieldErrors:{login:"Incorrect - Not found"}}, {status:401}); if(byLogin.password!==b.password) return NextResponse.json({ok:false, error:"Password - Incorrect - Wrong password - NO access", fieldErrors:{password:"Incorrect - Wrong password"}}, {status:401}); if(byLogin.admission!==b.admission) return NextResponse.json({ok:false, error:"Admission - Incorrect - Does not match - NO access", fieldErrors:{admission:"Incorrect - Does not match"}}, {status:401}); if(byLogin.registration!==b.registration) return NextResponse.json({ok:false, error:"Registration - Incorrect - Does not match - NO access", fieldErrors:{registration:"Incorrect - Does not match"}}, {status:401}); }
const dob2=new Date(body.birthday||""); const today2=new Date(); let serverAge=today2.getFullYear()-dob2.getFullYear(); const mm2=today2.getMonth()-dob2.getMonth(); if(mm2<0 || (mm2===0 && today2.getDate()<dob2.getDate())) serverAge--;
  const g2=(body.gender||"").toLowerCase(); const m2=(body.marital||"").toLowerCase();
  let need2=false; let msg2="";
  if(!m2.includes("widow")){
    if(g2==="male" && m2.includes("single") && serverAge<17){ need2=true; msg2="Male Single Below 17 - Guardian Required"; }
    if(g2==="female" && m2.includes("single") && serverAge<27){ need2=true; msg2="Female Single Below 27 - Guardian Required"; }
    if(g2==="female" && m2.includes("married") && serverAge<=35){ need2=true; msg2="Married Woman 35 and Below - Husband Required"; }
  }
  if(need2 && (!body.approverName || !body.approverPhone)) return NextResponse.json({ok:false, error:msg2+" - Backend blocked"});
  if(String(serverAge)!==String(body.age)) return NextResponse.json({ok:false, error:"Backend blocked - Age must match Birthday"});
  if(!body.country || !body.state || !body.town) return NextResponse.json({ok:false, error:"Backend blocked - Country + State + Town required"});
  if(!["male","female"].includes(g2)) return NextResponse.json({ok:false, error:"Backend blocked - Gender must be Male or Female"});
  return NextResponse.json({ok:true});
}
return NextResponse.json({ok:false, error:"Unknown action - NO access"}, {status:400});
}
