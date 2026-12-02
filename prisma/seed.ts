import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashed = await bcrypt.hash("ToorisAdmin123!", 10);

  const institution = await prisma.institution.upsert({
    where: { name: "Tooris Demo Institution", slug: "tooris-demo-institution" },
    update: {},
    create: {
            name: "Tooris Demo Institution", slug: "tooris-demo-institution",
    },
  });

  const admin = await prisma.user.upsert({
    where: { email: "admin@tooris.edu" },
    update: {},
    create: {
      email: "admin@tooris.edu",
        password: hashed,
    role: "SUPER_ADMIN",
      },
  });

  await prisma.institutionMember.upsert({
    where: {
      userId_institutionId: {
        userId: admin.id,
        institutionId: institution.id,
          },
    },
    update: { role: "SUPER_ADMIN" },
    create: {
      userId: admin.id,
        institutionId: institution.id,
        role: "SUPER_ADMIN",
      
    },
  });

  console.log("Seed done:", admin.email, institution.name);
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });