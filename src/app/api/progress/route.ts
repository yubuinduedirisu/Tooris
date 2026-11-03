import{NextResponse}from"next/server";export async function GET(){return NextResponse.json({future:"F3 Progress REAL",courses:[{id:1,name:"JAMB",pct:67},{id:2,name:"WAEC",pct:45}],overall:56})}
export async function POST(r:Request){const b=await r.json();return NextResponse.json({updated:true,courseId:b.courseId,newPct:b.pct})}
