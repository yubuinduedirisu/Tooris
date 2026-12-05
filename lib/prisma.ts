import { PrismaClient } from "@prisma/client";
const g = global as any;
export const prisma = g.__prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") g.__prisma = prisma;
