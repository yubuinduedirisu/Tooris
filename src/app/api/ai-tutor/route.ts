import{NextResponse}from"next/server";export async function POST(r:Request){const {q}=await r.json();return NextResponse.json({future:"F10 AI Tutor",answer:"AI answer for: "+q})}
export async function GET(){return NextResponse.json({future:"F10 ready"})}
