import Link from "next/link";
import { PrismaClient } from "@prisma/client";
import EnrollButton from "../../../components/EnrollButton";
const prisma = new PrismaClient();

export default async function CoursePage({ params }: { params: { id: string } }) {
  const course = await prisma.course.findUnique({ where: { id: params.id } });
  if (!course) return <div style={{padding:20}}>Course not found - <Link href="/courses">Back to courses</Link></div>;
  
  const user = await prisma.user.findFirst();
  const userId = user?.id || "test";

  return (
    <div style={{ padding: "20px" }}>
      <h1>{course.title}</h1>
      <p><b>Level:</b> {course.level}</p>
      <p><b>Child Safe:</b> {course.isChildSafe ? "Yes" : "No"}</p>
      <br/>
      <EnrollButton courseId={course.id} userId={userId} />
      <br/><br/>
      <Link href="/my-courses">→ My Courses</Link> | <Link href="/">Home</Link>
    </div>
  );
}
