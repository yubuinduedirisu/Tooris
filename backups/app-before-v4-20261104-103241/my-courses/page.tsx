import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";

export default async function MyCoursesPage(){
  try{
    const c = cookies().get("tooris_user")?.value;
    if(!c) return <div style={{padding:20}}><h1>Not logged in</h1><a href="/login">→ Login</a></div>;
    const user = JSON.parse(decodeURIComponent(c));
    const enrolls = await prisma.enrollment.findMany({ where:{userId:user.id} });
    const courseIds = enrolls.map((e:any)=>e.courseId);
    const courses = courseIds.length ? await prisma.course.findMany({ where:{id:{in:courseIds}} }) : [];
    const map:any={}; courses.forEach((x:any)=>map[x.id]=x);
    return (
      <div style={{padding:20}}>
        <h1>✅ App is Running! M6 Enrollment working</h1>
        <h2>My Courses - {enrolls.length} enrolled</h2>
        <p>{user.email} - {user.role}</p>
        {enrolls.map((e:any)=>(
          <div key={e.id} style={{border:"1px solid #ccc",padding:10,margin:10}}>
            <b>{map[e.courseId]?.title || "Course: "+e.courseId}</b><br/>
            Enrolled: {new Date(e.createdAt).toLocaleString()}
          </div>
        ))}
        <a href="/courses">→ Courses</a> | <a href="/dashboard">→ Dashboard</a>
      </div>
    )
  }catch(e:any){
    return <div style={{padding:20}}><h2>Error: {e.message}</h2><pre>{e.stack?.slice(0,600)}</pre></div>
  }
}
