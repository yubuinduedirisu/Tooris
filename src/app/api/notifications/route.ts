import{NextResponse}from"next/server";export async function GET(){return NextResponse.json({future:"F8 Notify REAL",list:[]})}
export async function POST(r:Request){return NextResponse.json({sent:true,...(await r.json())})}
