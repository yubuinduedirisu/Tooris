import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
type UserPayload = { id: string; email: string; role: string };
export async function getCurrentUser(): Promise<UserPayload | null> {
  try {
    const c = await cookies();
    const token = c.get("token")?.value;
    if (!token) return null;
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as UserPayload;
    return { id: decoded.id, email: decoded.email, role: decoded.role };
  } catch {
    return null;
  }
}
export function isSupreme(r: string) { return r === "SUPREME_AUTHORITY"; }
export function isSecurity(r: string) { return r === "SECURITY_AGENT" || r === "SUPREME_AUTHORITY"; }
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export async function registerWithAccessCode(input: {
  email: string;
  password: string;
  role?: string;
  age?: number;
  guardianEmail?: string;
  accessCode: string;
}) {
  if (!input.email || !input.password || !input.accessCode) throw new Error("Missing fields");
  if (input.password.length < 8) throw new Error("Password 8-72");

  const code = await prisma.accessCode.findUnique({ where: { code: input.accessCode } });
  if (!code || code.status !== "ACTIVE" || code.usedAt) throw new Error("Invalid AccessCode");

  const existing = await prisma.user.findUnique({ where: { email: input.email } });
  if (existing) throw new Error("Email already registered");

  const isChild = input.age !== undefined && input.age < 18;
  if (isChild && !input.guardianEmail) throw new Error("Guardian email required");

  const hashed = await bcrypt.hash(input.password, 12);

  const user = await prisma.user.create({
    data: {
      email: input.email,
      password: hashed,
      role: input.role || "STUDENT",
      age: input.age ?? null,
      isChild,
      guardianEmail: input.guardianEmail ?? null,
      consentGiven: isChild ? false : true,
      dataProtected: true,
    },
    select: { id: true, email: true, role: true, createdAt: true },
  });

  await prisma.accessCode.update({
    where: { code: input.accessCode },
    data: { status: "USED", usedAt: new Date() },
  });

  return user;
}
