const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const p = new PrismaClient();
async function main(){
  const hash = await bcrypt.hash("12345", 10);
  const email = "tooris@gmail.com";
  const user = await p.user.upsert({
    where:{email},
    update:{password:hash, fullName:"Tooris Admin"},
    create:{email, fullName:"Tooris Admin", password:hash}
  });
  console.log("User ready:", user.email);
}
main().finally(()=>p.$disconnect());
