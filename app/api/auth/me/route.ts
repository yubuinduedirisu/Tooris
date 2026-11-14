import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
export async function GET(req: Request){
  const token = req.headers.get("cookie")?.split("token=")[1]?.split(";")[0];
  if(!token) return NextResponse.json({success:false,error:"Not logged in"},{status:401});
  try{
    const u = jwt.verify(token, process.env.JWT_SECRET!) as { id: string; email?: string; role?: string };
    return NextResponse.json({success:true,ok:true,user:{id:u.id,email:u.email,role:u.role},data:{user:{id:u.id,email:u.email,role:u.role}}});
  }catch{ return NextResponse.json({success:false,error:"Invalid token"},{status:401}); }
}
