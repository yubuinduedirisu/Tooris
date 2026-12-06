import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export default async function MyCoursesPage() {
  let user = null;
  let enrolls: Awaited<ReturnType<typeof prisma.enrollment.findMany>> = [];
  let courses: Awaited<ReturnType<typeof prisma.course.findMany>> = [];
  let errorMsg = "";
  let errorStack = "";

  try {
    user = await getCurrentUser();
    if (user) {
      enrolls = await prisma.enrollment.findMany({ where: { userId: user.id } });
      const courseIds = enrolls.map((e: any) => e.courseId);
      courses = courseIds.length
        ? await prisma.course.findMany({ where: { id: { in: courseIds } } })
        : [];
    }
  } catch (e: unknown) {
    const err = e instanceof Error ? e : new Error(String(e));
    errorMsg = (err instanceof Error ? err.message : 'NETWORK ERROR');
    errorStack = err.stack?.slice(0, 600) ?? "";
  }

  if (errorMsg) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Error: {errorMsg}</h2>
        <pre>{errorStack}</pre>
      </div>
    );
  }

  if (!user) {
    return (
      <div style={{ padding: 20 }}>
        <h1>Not logged in</h1>
        <Link href="/login">Login</Link>
      </div>
    );
  }

  const map: Record<string, (typeof courses)[number]> = {};
  courses.forEach((x: any) => (map[x.id] = x));

  return (
    <div style={{ padding: 20 }}>
      <h1>✅ App is Running! M6 Enrollment working</h1>
      <h2>My Courses - {enrolls.length} enrolled</h2>
      <p>{user.email} - {user.role}</p>
      {enrolls.map((e: any) => (
        <div key={e.id} style={{ border: "1px solid #ccc", padding: 10, margin: 10 }}>
          <b>{map[e.courseId]?.title || "Course: " + e.courseId}</b>
          <br />
          Enrolled: {new Date(e.createdAt).toLocaleString()}
        </div>
      ))}
      <Link href="/courses">Courses</Link> | <Link href="/dashboard">Dashboard</Link>
    </div>
  );
}
