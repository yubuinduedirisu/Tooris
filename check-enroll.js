const { PrismaClient } = require('@prisma/client');
const p=new PrismaClient();
(async()=>{
 try{
  const e=await p.enrollment.findMany().catch(e=>{console.log("no enrollment table:",e.message); return []});
  const c=await p.course.findMany().catch(e=>{console.log("no course table:",e.message); return []});
  const u=await p.user.findMany();
  console.log("USERS:", u.length);
  console.log("COURSES:", c.length, c.map(x=>x.title||x.id).slice(0,5));
  console.log("ENROLLMENTS:", e.length, e.slice(0,5));
 }catch(err){ console.error(err); }
 await p.$disconnect();
})();
