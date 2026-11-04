import{NextResponse}from"next/server";export async function GET(){return NextResponse.json({future:"F4 Offline REAL",queue:[],synced:true,lastSync:Date.now()})}
export async function POST(r:Request){return NextResponse.json({queued:true,offline:true,...(await r.json())})}
