const { PrismaClient } = require('@prisma/client');
const p = new PrismaClient();
async function main(){
  const users = await p.user.findMany();
  console.log(users);
  const courses = await p.course.findMany();
  console.log("courses:", courses.length);
}
main().finally(()=>p.$disconnect());
