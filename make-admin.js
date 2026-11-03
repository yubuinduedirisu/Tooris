const {PrismaClient} = require('@prisma/client');
const bcrypt = require('bcryptjs');
const p = new PrismaClient();
async function run(){
  const email = 'tooris@gmai.com';
  const hash = await bcrypt.hash('admin123',10);
  const u = await p.user.update({where:{email}, data:{password:hash, role:'SUPREME_AUTHORITY'}});
  console.log('Updated:', u.email, u.role);
  process.exit(0);
}
run();
