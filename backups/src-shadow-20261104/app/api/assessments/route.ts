import{NextResponse}from"next/server";export async function POST(r:Request){const b=await r.json();return NextResponse.json({id:Date.now().toString(),score:85,passed:true,...b,future:"F3"})}
export async function GET(){return NextResponse.json({future:"F3 Assessment Engine",types:["quiz","exam","cert"]})}
