import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

console.log("Before Users:", await prisma.user.count());

// 1. Delete children first
await prisma.enrollmentLog.deleteMany({}).catch(()=>{});
await prisma.enrollment.deleteMany({}).catch(()=>{});
await prisma.institutionMember.deleteMany({}).catch(()=>{});
await prisma.consentLog.deleteMany({}).catch(()=>{});
await prisma.auditLog.deleteMany({}).catch(()=>{});
await prisma.securityEvent.deleteMany({}).catch(()=>{});
await prisma.accessCode.deleteMany({}).catch(()=>{});
await prisma.systemLog.deleteMany({}).catch(()=>{});

// 2. Now delete users
await prisma.user.deleteMany({});

console.log("After Users:", await prisma.user.count());
await prisma.$disconnect();
