const { PrismaClient } = require('@prisma/client');
const p = new PrismaClient();
(async()=>{
  const users = await p.users.count();
  const courses = await p.courses.count();
  const lessons = await p.lessons.count();
  console.log(`✅ DB: ${users} users, ${courses} courses, ${lessons} lessons`);
  await p.$disconnect();
})();
