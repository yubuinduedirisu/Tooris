import { PORTALS } from "@/lib/roles";
export default function Page(){ return <main style={{padding:32,fontFamily:"sans-serif"}}><h1>{PORTALS.admin.title}</h1><p>{PORTALS.admin.desc}</p><p>Only Founder / Super Authority / System Admin / Platform Admin / Institution Admin can enter here.</p><a href="/">← Back to Home</a></main> }
