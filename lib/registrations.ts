export type Reg = { id:string; name:string; institution:string; idType:string; idNumber:string; role:string; active:boolean; createdAt:string };
export const norm = (s:string)=>(s||"").toLowerCase().trim().replace(/\s+/g," ");
export const STORE: { list: Reg[] } = (globalThis as any).__tooris_regs || ((globalThis as any).__tooris_regs = { list: [
  {id:"1", name:"Aisha Bello Musa", institution:"Gombe State University", idType:"Admission Number", idNumber:"ADM-2024-001", role:"Student", active:true, createdAt:new Date().toISOString()},
]});
export function findMatch(name:string, institution:string, idType:string, idNumber:string){
  return STORE.list.find((r: any) => r.active && norm(r.name)===norm(name) && norm(r.institution)===norm(institution) && norm(r.idType)===norm(idType) && norm(r.idNumber)===norm(idNumber));
}
