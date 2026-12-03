import { NextResponse } from "next/server";
// FACE 1 - Backend validation ONLY. No identity proof from UI alone.
// TODO Batch 2: match against pre-registration DB, generate gateway code.
export async function POST(req: Request){
  const { idType, idNumber, fullName, institution, contact, email, accountType } = await req.json();
  const warnings: string[] = [];
  if(!idNumber || idNumber.trim().length < 3) warnings.push("Identification number required");
  if(!fullName || fullName.trim().length < 3) warnings.push("Full name required");
  if(!institution) warnings.push("Institution required");
  if(!contact && !email) warnings.push("Contact or email required");
  if(warnings.length > 0) return NextResponse.json({status:"INVALID",message:"Check fields",warnings});
  // PLACEHOLDER: Pre-registration match not yet connected to DB - DO NOT mark COMPLETE
  return NextResponse.json({status:"RECEIVED",message:`${idType} received for verification. Gateway code will be issued after backend pre-registration match.`,next:"Face 2 - Gateway (to be built)",warnings:["Pre-registration DB match: NOT YET IMPLEMENTED"]});
}
