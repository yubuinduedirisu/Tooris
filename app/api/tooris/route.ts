import { NextResponse } from "next/server";
const USERS = [{ login: "owner@tooris.com", phone: "08106086138", password: "owner001", admission: "001", registration: "001" },{ login: "test@tooris.com", phone: "08000000000", password: "test123", admission: "002", registration: "002" },];
export async function POST(req:any){ const body=await req.json();
(req: Request){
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
return NextResponse.json({ok:true});
}
return NextResponse.json({ok:false, error:"Unknown action - NO access"}, {status:400});
}
