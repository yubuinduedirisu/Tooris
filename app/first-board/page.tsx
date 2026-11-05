import Link from "next/link";
export default function FirstBoard() {
  return (
    <div style={{padding:40, fontFamily:"sans-serif", maxWidth:700}}>
      <h1>TOORIS // FIRST BOARD</h1>
      <p><b>SACGUARDIAN Law 2:</b> First Board before security entrance, followed by Tooris Home</p>
      <div style={{marginTop:24, border:"2px solid black", padding:20, borderRadius:8}}>
        <p>🆕 New User Journey (Law 3): <Link href="/register/new"><b>Register New</b></Link></p>
        <p>👤 Existing User Journey (Law 3): <Link href="/register/existing"><b>Verify Existing</b></Link></p>
        <br/>
        <Link href="/gateway" style={{background:"black",color:"white",padding:"12px 24px", textDecoration:"none", borderRadius:6, display:"inline-block"}}>ENTER GATEWAY → Law 1</Link>
      </div>
      <br/>
      <small>Stage 3 preserved: <Link href="/courses">All Courses</Link> | <Link href="/my-courses">My Courses (1)</Link> | <Link href="/">Home</Link></small>
      <br/><br/>
      <small>Status: FUTURE 1 - IN PROGRESS</small>
    </div>
  )
}
