import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function StudentDashboard() {
  const token = (await cookies()).get("token")?.value;
  if (!token) {
    return (
      <main className="mx-auto max-w-3xl p-6">
        <h1 className="text-3xl font-bold">Student Dashboard</h1>
        <p className="mt-2 text-gray-600">Please log in to see your courses.</p>
        <Link href="/login" className="mt-4 inline-block rounded bg-black px-4 py-2 text-white">Log in</Link>
      </main>
    );
  }
  let decoded: any = null;
  try { decoded = jwt.verify(token, process.env.JWT_SECRET!); } catch { decoded = null; }
  if (!decoded) {
    return (
      <main className="mx-auto max-w-3xl p-6">
        <h1 className="text-3xl font-bold">Session expired</h1>
        <Link href="/login" className="mt-4 inline-block rounded bg-black px-4 py-2 text-white">Log in again</Link>
      </main>
    );
  }
  const userId = decoded.userId || decoded.id || decoded.sub;
  const user = userId ? await prisma.user.findUnique({ where: { id: String(userId) } }) : null;
  const enrollments = userId ? await prisma.enrollment.findMany({
    where: { userId: String(userId) },
    include: { course: true },
    orderBy: { createdAt: "desc" },
  }) : [];

  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="text-3xl font-bold">Student Dashboard</h1>
      <p className="mt-1 text-gray-600">Welcome back, {user?.email || decoded.email || "Student"} • Role: {user?.role || decoded.role}</p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded border p-4"><p className="text-sm text-gray-500">Enrolled Courses</p><p className="text-3xl font-bold">{enrollments.length}</p></div>
        <div className="rounded border p-4"><p className="text-sm text-gray-500">Role</p><p className="text-xl font-bold">{user?.role || "-"}</p></div>
        <div className="rounded border p-4"><p className="text-sm text-gray-500">Account</p><p className="text-sm">{user?.email || "-"}</p></div>
      </div>
      <h2 className="mt-8 text-xl font-bold">My Courses</h2>
      {enrollments.length === 0 ? (
        <div className="mt-4 rounded border p-6">
          <p>You are not enrolled in any course yet.</p>
          <Link href="/marketplace" className="mt-3 inline-block rounded bg-black px-4 py-2 text-white">Browse Courses</Link>
        </div>
      ) : (
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {enrollments.map((e: any) => (
            <div key={e.id} className="rounded border p-4">
              <h3 className="font-bold">{e.course?.title || "Course"}</h3>
              <p className="text-sm text-gray-600">Level: {e.course?.level || "ALL"} • Enrolled: {new Date(e.createdAt).toLocaleDateString()}</p>
              <Link href="/my-courses" className="mt-3 inline-block text-sm font-semibold underline">Continue Learning →</Link>
            </div>
          ))}
        </div>
      )}
      <div className="mt-8 flex gap-3">
        <Link href="/my-courses" className="rounded border px-4 py-2">My Courses</Link>
        <Link href="/marketplace" className="rounded border px-4 py-2">Marketplace</Link>
      </div>
    </main>
  );
}
