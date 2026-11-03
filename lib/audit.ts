import { prisma } from "./prisma";
export async function audit(a:any, s:string, t?:string, d?:string){try{await prisma.auditLog.create({data:{actorId:a?.id||null, actorEmail:a?.email||"system", action:s, target:t||"", detail:d||""}})}catch{}}
export async function secEvent(ty:string, em:string|null, se:string, de:string, bl:boolean){try{await prisma.securityEvent.create({data:{type:ty, email:em||"unknown", severity:se, detail:de, blocked:bl}})}catch{}}
