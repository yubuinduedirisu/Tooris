import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashed = await bcrypt.hash("ToorisAdmin123!", 10);

  const institution = await prisma.institution.upsert({
    where: { slug: "tooris-demo" },
    update: {},
    create: {
      slug: "tooris-demo",
      name: "Tooris Demo Institution",
    },
  });

  const admin = await prisma.user.upsert({
    where: { email: "admin@tooris.edu" },
    update: {},
    create: {
      email: "admin@tooris.edu",
      name: "Tooris Super Admin",
      password: hashed,
      institutionId: institution.id,
    },
  });

  await prisma.membership.upsert({
    where: {
      userId_institutionId: {
        userId: admin.id,
        institutionId: institution.id,
      },
    },
    update: { role: "SUPER_ADMIN", status: "ACTIVE" },
    create: {
      userId: admin.id,
      institutionId: institution.id,
      role: "SUPER_ADMIN",
      status: "ACTIVE",
    },
  });

  console.log("Seed done:", admin.email, institution.slug);
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
