import { PORTALS } from "@/lib/roles";
export default function Page(){ return <main style={{padding:32,fontFamily:"sans-serif"}}><h1>{PORTALS.teacher.title}</h1><p>{PORTALS.teacher.desc}</p><p>Curriculum • Lessons • Students • Assessments</p><a href="/">← Back to Home</a></main> }
