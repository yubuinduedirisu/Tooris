import Link from "next/link"
export default function Home() {
  return (
    <div style={{padding:20}}>
      <h1>Learn-to-Learn v10 - 100%</h1>
      <p>Assessment: {new Date().toLocaleString("en-GB", {timeZone:"Africa/Lagos"})}</p>
      <Link href="/dashboard" style={{padding:10, background:"blue", color:"white"}}>Go to Dashboard</Link>
      <br/><br/>
      <Link href="/courses" style={{padding:10, background:"black", color:"white"}}>Go to Courses</Link>
    </div>
  )
}
