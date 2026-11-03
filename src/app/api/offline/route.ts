import{NextResponse}from"next/server";export async function GET(){return NextResponse.json({future:"F4 Offline",synced:true})}
export async function POST(r:Request){return NextResponse.json({saved:true,...(await r.json())})}
