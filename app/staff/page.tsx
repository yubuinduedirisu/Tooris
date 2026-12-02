import { PORTALS } from "@/lib/roles";
export default function Page(){ return <main style={{padding:32,fontFamily:"sans-serif"}}><h1>{PORTALS.staff.title}</h1><p>{PORTALS.staff.desc}</p><p>Assigned Offices • Duties • Responsibilities</p><a href="/">← Back to Home</a></main> }
