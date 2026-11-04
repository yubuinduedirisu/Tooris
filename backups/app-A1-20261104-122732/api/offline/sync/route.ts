import{NextResponse}from"next/server";export async function POST(){return NextResponse.json({synced:true})}
export async function GET(){return NextResponse.json({future:"F2"})}
