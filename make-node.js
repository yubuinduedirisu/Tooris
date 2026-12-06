const { PrismaClient } = require('@prisma/client');
async function main() {
  const p = new PrismaClient();
    const c = await p.accessCode.findUnique({ where: { code: 'TEST9999' } });
      console.log(c);
        await p.$disconnect();
        }
        main();