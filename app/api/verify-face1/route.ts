import { NextResponse } from "next/server";
const norm=(s:any)=>(s||"").toString().trim().toLowerCase();
export async function POST(req:Request){
const b=await req.json();
// All fields must be present for login - checked on frontend too
if(!b.n||!b.ins||!b.id||!b.gender||!b.age||!b.marital||!b.email) return NextResponse.json({ok:false,msg:"Full info required for login."});
const users=[{t:"Admission Number",id:"ADM-2024-001",role:"Student"}];
// Gate check: ONLY Admission / ID + Role must match pre-registration
const u=users.find((x: any) =>norm(x.id)===norm(b.id));
if(!u) return NextResponse.json({ok:true,login:true,gate:false,field:"id",msg:"Login granted - Full info complete. But ID Number does not match pre-registration, so NO code / NO directive for Main Entrance."});
if(norm(u.t)!==norm(b.t)) return NextResponse.json({ok:true,login:true,gate:false,field:"t",msg:"Login granted. But ID Type / Admission Number does not match, so NO code / NO directive."});
if(norm(u.role)!==norm(b.role)) return NextResponse.json({ok:true,login:true,gate:false,field:"role",msg:"Login granted. But Role does not match, so NO code / NO directive."});
return NextResponse.json({ok:true,login:true,gate:true});
}
