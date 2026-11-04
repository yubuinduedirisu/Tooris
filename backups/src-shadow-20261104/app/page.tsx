import Link from "next/link";

export default function Home() {
  return (
    <main style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:20,fontFamily:"sans-serif"}}>
      <h1 style={{fontSize:32,fontWeight:"bold"}}>Tooris 🎉</h1>
      <p style={{marginTop:10,color:"#666"}}>App is Live on Vercel!</p>
      <Link href="/login" style={{marginTop:20,padding:"12px 24px",background:"black",color:"white",borderRadius:8,textDecoration:"none"}}>
        Go to Login →
      </Link>
      <p style={{marginTop:30,fontSize:12,color:"#999"}}>Build eb57342 Ready</p>
    </main>
  )
}
