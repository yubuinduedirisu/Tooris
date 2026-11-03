import{NextResponse}from"next/server";export async function GET(){return NextResponse.json({future:"F12 Live Classes",live:["Math 101 7PM","English 8PM"]})}
export async function POST(r:Request){return NextResponse.json({joined:true,...(await r.json())})}
