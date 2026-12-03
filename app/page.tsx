export default function Home(){
 return <div style={{padding:20,fontFamily:"sans-serif",maxWidth:700,margin:"0 auto",textAlign:"center"}}>
  <h1 style={{fontSize:48}}>Tooris</h1>
  <p>Book trusted home services in Nigeria</p>
  <div style={{display:"flex",gap:12,justifyContent:"center",marginTop:24}}>
   <a href="/services" style={{background:"#000",color:"#fff",padding:"12px 20px",borderRadius:8,textDecoration:"none"}}>Book a Service</a>
   <a href="/admin" style={{border:"1px solid #000",padding:"12px 20px",borderRadius:8,textDecoration:"none",color:"#000"}}>Admin</a>
  </div>
 </div>
}
