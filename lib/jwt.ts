import jwt from 'jsonwebtoken'
const SECRET = process.env.JWT_SECRET || "tooris-secret-key-2026"
export async function signToken(payload: any){
  return jwt.sign(payload, SECRET, { expiresIn: "7d" })
}
export async function verifyToken(token: string){
  try{ return jwt.verify(token, SECRET) }catch{ return null }
}
