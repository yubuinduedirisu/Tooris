const { PrismaClient } = require('@prisma/client');
const p = new PrismaClient();
async function main(){
  const email = "tooris@gmail.com";
  let user = await p.user.findUnique({where:{email}});
  if(!user){
    user = await p.user.create({data:{
      email,
      fullName: "Tooris Admin",
      password: "12345" // change after login if you hash
    }});
    console.log("CREATED:", user.email);
  } else {
    user = await p.user.update({where:{email}, data:{password:"12345"}});
    console.log("UPDATED password to 12345 for:", user.email);
  }
  const all = await p.user.findMany();
  console.log("All users:", all.map(u=>u.email));
}
main().catch(e=>{console.error(e);process.exit(1)}).finally(()=>p.$disconnect());
