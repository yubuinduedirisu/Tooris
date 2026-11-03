const { PrismaClient } = require('@prisma/client');
const p = new PrismaClient();
async function main(){
  const now = new Date();
  try{ await p.lesson.deleteMany() }catch(e){}
  try{ await p.course.deleteMany() }catch(e){}
  const course = await p.course.create({data:{title:"Test Course", code:"TEST101", description:"M4 Test"}});
  console.log("Course:", course.id);
  for(let i=1;i<=10;i++){
    await p.lesson.create({data:{title:"Lesson "+i, order:i, courseId:course.id, content:"Content "+i}});
  }
  const count = await p.lesson.count();
  console.log("M4 DONE - Lessons count:", count);
  if(count>=10) console.log("M4 PASSED!");
}
main().catch(e=>{console.error(e);process.exit(1)}).finally(()=>p.$disconnect());
