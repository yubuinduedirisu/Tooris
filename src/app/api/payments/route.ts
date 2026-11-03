import{NextResponse}from"next/server";export async function GET(){return NextResponse.json({future:"F5 Payments",providers:["Paystack","Flutterwave"],currency:"NGN"})}
export async function POST(r:Request){return NextResponse.json({paid:true,tx:"TX"+Date.now(),...(await r.json())})}
