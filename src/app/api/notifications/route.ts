import{NextResponse}from"next/server";export async function GET(){return NextResponse.json({future:"F8 Notify",unread:3,list:[{id:1,msg:"Welcome to F8"}]})}
export async function POST(r:Request){return NextResponse.json({sent:true,...(await r.json())})}
