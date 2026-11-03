import{NextResponse}from"next/server";export async function GET(){return NextResponse.json({future:"F9 Certificates",certs:[{id:"CERT-1",user:"You",course:"Founder"}]})}
export async function POST(r:Request){return NextResponse.json({issued:true,id:"CERT-"+Date.now(),...(await r.json())})}
