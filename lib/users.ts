import { prisma } from "./prisma";
import bcrypt from "bcryptjs";

export type U = { id: string; email: string; passwordHash: string; role: string };

export async function findUser(email: string): Promise<U | null> {
  const u = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
  if (!u) return null;
  return { id: u.id, email: u.email, passwordHash: u.password, role: u.role };
}

export async function saveUser(email: string, passwordHash: string, role: string): Promise<U> {
  const u = await prisma.user.create({ data: { email: email.toLowerCase(), password: passwordHash, role } });
  return { id: u.id, email: u.email, passwordHash: u.password, role: u.role };
}

export async function hash(p: string) { return bcrypt.hash(p, 10); }
export async function check(p: string, h: string) { return bcrypt.compare(p, h); }
