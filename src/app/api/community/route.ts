import{NextResponse}from"next/server";export async function GET(){return NextResponse.json({future:"F11 Community",members:320,posts:12})}
export async function POST(r:Request){return NextResponse.json({posted:true,...(await r.json())})}
