import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const hashed = await bcrypt.hash('Admin123!', 10)
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@learntolearn.ng' },
    update: {},
    create: {
      email: 'admin@learntolearn.ng',
      password: hashed,
      name: 'Admin',
      role: 'ADMIN'
    }
  })
  console.log('Admin created:', admin.email)

  const course = await prisma.course.upsert({
    where: { id: 'course-1' },
    update: {},
    create: {
      id: 'course-1',
      title: 'Learn How to Learn',
      description: 'Master learning techniques'
    }
  })
  console.log('Course created:', course.title)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
