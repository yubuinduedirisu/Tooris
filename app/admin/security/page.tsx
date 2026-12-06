import { prisma } from "@/lib/prisma";
import { getCurrentUser, isSecurity } from "@/lib/auth";
import { redirect } from "next/navigation";
export default async function Page(){
  const user = await getCurrentUser();
  if (!user?.email) redirect("/login");
  if (!isSecurity(user.role)) { redirect("/"); }
  const u = await prisma.user.findUnique({ where: { email: user.email } });
  if (u?.role === "STUDENT") redirect("/dashboard");
  const events = await prisma.securityEvent.findMany({ orderBy: { createdAt: "desc" }, take: 50 });
  const logs = await prisma.enrollmentLog.findMany({ orderBy: { createdAt: "desc" }, take: 50 });
  return (<div className="p-6 space-y-6"><h1 className="text-2xl font-bold">Security Center - M6</h1>
    <div className="bg-white p-4 rounded shadow"><h2 className="font-bold text-red-600">SecurityEvent: {events.length}</h2>{events.map((e: any) => <div key={e.id} className="text-xs border-b py-1">{e.type} | {e.email} | {e.detail}</div>)}</div>
    <div className="bg-white p-4 rounded shadow"><h2 className="font-bold text-blue-600">EnrollmentLog: {logs.length}</h2>{logs.map((l: any) => <div key={l.id} className="text-xs border-b py-1">{l.action} | {l.roleAtTime} | {l.courseId.slice(0,6)}</div>)}</div></div>);
}
