import fs from "fs"; import path from "path"; import bcrypt from "bcryptjs";
const FILE = path.join(process.cwd(),"data/users.json");
export type U={id:string,email:string,passwordHash:string,role:string};
export function getUsers():U[]{ try{ return JSON.parse(fs.readFileSync(FILE,"utf8")); }catch{ return []; } }
export function saveUser(u:U){ const all=getUsers(); all.push(u); fs.writeFileSync(FILE, JSON.stringify(all,null,2)); }
export async function findUser(email:string){ return getUsers().find(x=>x.email.toLowerCase()===email.toLowerCase()); }
export async function hash(p:string){ return bcrypt.hash(p,10); }
export async function check(p:string,h:string){ return bcrypt.compare(p,h); }
