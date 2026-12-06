const { PrismaClient } = require('@prisma/client');
async function main() {
  const p = new PrismaClient();
    await p.accessCode.create({
        data: { code: 'TEST9999' }
          });
            console.log('created TEST9999');
              await p.$disconnect();
              }
              main();