import { COURSES } from "@/lib/courses";
export default function Courses(){ return <main style={{padding:24,fontFamily:"sans-serif"}}><h1>Courses</h1>{COURSES.map((c: any) =><div key={c.id} style={{border:"1px solid #ddd",padding:12,margin:8,borderRadius:8}}><b>{c.title}</b><p>{c.lessons} lessons</p></div>)}</main> }
