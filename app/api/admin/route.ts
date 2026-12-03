import { NextResponse } from "next/server";
export async function GET(){
 return NextResponse.json({success:true, users:2, payments:1, totalRevenue:5000});
}
