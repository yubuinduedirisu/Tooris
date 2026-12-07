export default function Home(){
 const b={display:'block',padding:14,margin:'8px 0',textAlign:'center' as const,background:'#000',color:'#fff',borderRadius:8,textDecoration:'none',fontWeight:600};
 const b2={...b,background:'#fff',color:'#000',border:'1px solid #000'};
 return(<main style={{padding:20,maxWidth:520,margin:'0 auto',fontFamily:'sans-serif'}}>
 <h1 style={{fontSize:38}}>TOORIS</h1><p>Welcome to TOORIS - Learn, Services, Community.</p>
 <div style={{background:'#f5f5f5',padding:14,borderRadius:10}}><h3>About TOORIS</h3><p><b>Mission:</b> Trusted education, services & community for Nigeria.</p><p><b>Vision:</b> One platform for learning, institutions, business & community.</p><p>✅ Educational Services<br/>✅ Institutional Services<br/>✅ Business & Organisational Services<br/>✅ AI-Powered Learning<br/>✅ Community Services</p></div>
 <a href="/login" style={b}>🔑 Login</a><a href="/access" style={b}>📝 Register</a><a href="/category" style={b2}>🌍 Explore TOORIS</a><a href="/help" style={b2}>❓ Help & Support</a>
 <p>🌐 Language: <select><option>English</option><option>Hausa</option><option>Yoruba</option><option>Igbo</option><option>French</option></select></p>
 <p>Contact: support@tooris.app | Yola, Adamawa</p><p style={{fontSize:12}}>FACE ONE: Identity • FACE TWO: Verification • FACE THREE: Service Access | LEVEL 1: TOORIS Eligibility • LEVEL 2: Institutional Membership</p></main>)}
