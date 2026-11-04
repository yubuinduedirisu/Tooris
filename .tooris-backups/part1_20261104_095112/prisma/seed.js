const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()
async function main() {
  const inst = await prisma.institution.upsert({
    where: { slug: 'tooris-demo' },
    update: {},
    create: { name: 'Tooris Demo Institute', slug: 'tooris-demo', description: 'Demo institution for testing courses' }
  })
  console.log('✅ Institution:', inst.id, inst.name)
  const count = await prisma.institution.count()
  console.log('Total institutions:', count)
}
main().then(()=>process.exit(0)).catch(e=>{console.error(e);process.exit(1)})
