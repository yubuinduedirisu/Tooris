import Link from "next/link";
export default function Home() {
  return (
    <div style={{padding:40}}>
      <h1>✅ App is Running!</h1>
      <p>M6 Enrollment working</p>
      <Link href="/my-courses" style={{color:"blue", fontSize:20}}>→ Go to My Courses</Link>
      <br/><br/>
      <Link href="/api/enroll?userId=cmvxp1gu30006vnivzcv01zw" style={{color:"green"}}>→ Test API</Link>
    </div>
  );
}
