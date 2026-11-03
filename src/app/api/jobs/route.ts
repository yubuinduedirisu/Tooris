import{NextResponse}from"next/server";export async function GET(){return NextResponse.json({future:"F4 Jobs",jobs:[{id:"1",title:"Founder Intern",match:92}],count:1})}
export async function POST(r:Request){return NextResponse.json({matched:true, ...(await r.json())})}
