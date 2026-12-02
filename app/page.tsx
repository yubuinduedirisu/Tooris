import { PORTALS } from "@/lib/roles";
export default function Home(){
  return <main style={{padding:32,fontFamily:"sans-serif",maxWidth:720,margin:"0 auto"}}>
  <h1 style={{fontSize:42}}>TOORIS - All-in-One AI School Platform</h1>
  <p>Nigeria + Islamiyyah + International. AI Tutor, Digital Twin, Exams, Attendance, Fees, Admin.</p>
  <div style={{display:"grid",gap:12,marginTop:20}}>
    <a href="/login" style={{padding:16,background:"#000",color:"#fff",textAlign:"center",borderRadius:8}}>Enter Gateway / Login</a>
    <a href="/student" style={{padding:16,border:"1px solid #000",textAlign:"center",borderRadius:8}}>Student Portal - {PORTALS.student.desc}</a>
    <a href="/teacher" style={{padding:16,border:"1px solid #000",textAlign:"center",borderRadius:8}}>Teacher Portal - {PORTALS.teacher.desc}</a>
    <a href="/parent" style={{padding:16,border:"1px solid #000",textAlign:"center",borderRadius:8}}>Parent Portal - {PORTALS.parent.desc}</a>
    <a href="/staff" style={{padding:16,border:"1px solid #000",textAlign:"center",borderRadius:8}}>Staff Portal - {PORTALS.staff.desc}</a>
    <a href="/admin" style={{padding:16,border:"1px solid #000",textAlign:"center",borderRadius:8}}>Administrator Portal - {PORTALS.admin.desc}</a>
  </div>
  <h3 style={{marginTop:32}}>What TOORIS Does</h3>
  <p>AI Tutor with WhatsApp-style learning<br/>Digital Twin - tracks every student progress<br/>Curriculum - NERDC, WAEC, Islamiyyah<br/>Attendance, Exams, Grading, Reports<br/>Payments, Access Codes, Subscriptions<br/>About | Contact | Billing</p>
  </main>
}
