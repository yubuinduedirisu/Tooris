import { PrismaClient } from "@prisma/client";
import Link from "next/link";
export const dynamic = 'force-dynamic';
const prisma = new PrismaClient();

export default async function Courses() {
  const courses = await prisma.course.findMany();
  return (
    <div style={{ padding: "20px" }}>
      <h1>All Courses ({courses.length})</h1>
      {courses.map(c => (
        <div key={c.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "15px" }}>
          <h3><Link href={`/courses/${c.id}`} style={{color:"blue"}}>{c.title}</Link></h3>
          <p><b>Level:</b> {c.level} | <b>Child Safe:</b> {c.isChildSafe ? "Yes" : "No"}</p>
        </div>
      ))}
      <Link href="/my-courses">→ My Courses</Link>
    </div>
  );
}
