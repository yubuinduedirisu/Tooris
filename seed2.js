const { PrismaClient } = require('@prisma/client');
const p=new PrismaClient();
(async()=>{
 const users=await p.user.findMany();
 console.log("USERS IN DB:", users.length);
 console.log(users.map(u=>`${u.email} | ${u.role} | id:${u.id}`));
 if(users.length===0) console.log("DB EMPTY - seed failed");
 await p.$disconnect();
})();
