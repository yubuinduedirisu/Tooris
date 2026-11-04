import{NextResponse}from"next/server";export async function GET(){return NextResponse.json({future:"F10 AI REAL",ready:true})}
export async function POST(r:Request){const b=await r.json();return NextResponse.json({reply:"AI: "+b.q})}
