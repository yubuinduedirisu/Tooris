export default function Dashboard() {
  return (
    <main style={{padding:40,textAlign:"center",fontFamily:"sans-serif"}}>
      <h1>Dashboard 🎉</h1>
      <p>Welcome tooris@gmail.com</p>
      <p>Role: user</p>
      <p style={{marginTop:20,color:"green"}}>Login Successful! DB Fixed!</p>
      <a href="/login" style={{display:"inline-block",marginTop:20,padding:"10px 20px",background:"black",color:"white",borderRadius:8,textDecoration:"none"}}>Logout</a>
    </main>
  )
}
