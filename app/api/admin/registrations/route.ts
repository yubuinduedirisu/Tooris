import { NextResponse } from "next/server";
import { STORE, norm } from "@/lib/registrations";
export async function GET(){ return NextResponse.json({ok:true, total:STORE.list.length, list:STORE.list}); }
export async function POST(req:Request){
  const b = await req.json().catch(()=>({}));
  if(b.bulk){
    const lines = String(b.bulk).split("\n").map((l: any) =>l.trim()).filter(Boolean);
    const start = lines[0].toLowerCase().includes("full name") ? 1 : 0;
    let added=0; const errors:string[]=[];
    for(let i=start;i<lines.length;i++){
      const parts = lines[i].split(",").map((p: any) =>p.trim());
      if(parts.length<5){ errors.push(`Line ${i+1}: Need 5 columns`); continue; }
      const [name,institution,idType,idNumber,role]=parts;
      if(!name||!institution||!idType||!idNumber||!role){ errors.push(`Line ${i+1}: Empty field`); continue; }
      const dup = STORE.list.find((r: any) => norm(r.institution)===norm(institution) && norm(r.idNumber)===norm(idNumber));
      if(dup){ errors.push(`Line ${i+1}: Duplicate ${idNumber} for ${institution}`); continue; }
      STORE.list.push({id:Date.now().toString()+i, name, institution, idType, idNumber, role, active:true, createdAt:new Date().toISOString()}); added++;
    }
    return NextResponse.json({ok:true, added, errors, total:STORE.list.length});
  }
  const {name,institution,idType,idNumber,role}=b;
  if(!name||!institution||!idType||!idNumber||!role) return NextResponse.json({ok:false,msg:"All fields required"},{status:400});
  const dup = STORE.list.find((r: any) => norm(r.institution)===norm(institution) && norm(r.idNumber)===norm(idNumber));
  if(dup) return NextResponse.json({ok:false,msg:"Duplicate ID Number for this Institution"},{status:409});
  const rec={id:Date.now().toString(),name,institution,idType,idNumber,role,active:true,createdAt:new Date().toISOString()};
  STORE.list.push(rec); return NextResponse.json({ok:true, rec, total:STORE.list.length});
}
export async function PATCH(req:Request){
  const b=await req.json().catch(()=>({}));
  const r=STORE.list.find((x: any) =>x.id===b.id); if(!r) return NextResponse.json({ok:false,msg:"Not found"},{status:404});
  r.active=!!b.active; return NextResponse.json({ok:true, rec:r});
}
export async function DELETE(req:Request){
  const b=await req.json().catch(()=>({}));
  const i=STORE.list.findIndex(x=>x.id===b.id); if(i<0) return NextResponse.json({ok:false,msg:"Not found"},{status:404});
  STORE.list.splice(i,1); return NextResponse.json({ok:true, total:STORE.list.length});
}
