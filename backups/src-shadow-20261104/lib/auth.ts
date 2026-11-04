import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { prisma } from '@/lib/prisma'

const SECRET = process.env.JWT_SECRET || "tooris-secret-key-2026"

export async function hashPassword(password: string){
  const salt = await bcrypt.genSalt(10)
  return bcrypt.hash(password, salt)
}
export async function comparePassword(password: string, hash: string){
  return bcrypt.compare(password, hash)
}
export async function signToken(payload: any){
  return jwt.sign(payload, SECRET, { expiresIn: "7d" })
}
export async function verifyToken(token: string){
  try{ return jwt.verify(token, SECRET) }catch{ return null }
}
export async function getUserById(userId: string){
  return prisma.user.findUnique({
    where: { id: userId }
  })
}
