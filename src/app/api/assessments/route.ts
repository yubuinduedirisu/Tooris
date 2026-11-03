import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { verifyToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
      const token = req.cookies.get("token")?.value;
          if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
              const decoded: any = await verifyToken(token);
                  
                      const { courseId, studentEmail, role } = await req.json();
                          
                              const student = await prisma.users.findUnique({ where: { email: studentEmail } });
                                  if (!student) return NextResponse.json({ error: "Student not found" }, { status: 404 });
                                      
                                          const membership = await prisma.membership.findFirst({ where: { userId: decoded.id } });
                                              const course = await prisma.course.findFirst({ where: { id: courseId, institutionId: membership?.institutionId } });
                                                  if (!course) return NextResponse.json({ error: "Course not in your institution" }, { status: 403 });

                                                      const assignment = await prisma.courseAssignment.create({
                                                            data: {
                                                                    id: "assign_" + Date.now(),
                                                                            userId: student.id,
                                                                                    courseId: course.id,
                                                                                            role: role || "student",
                                                                                                    assignedAt: new Date()
                                                                                                          }
                                                                                                              });
                                                                                                                  return NextResponse.json(assignment);
                                                                                                                    } catch (e: any) {
                                                                                                                        return NextResponse.json({ error: e.message }, { status: 500 });
                                                                                                                          }
                                                                                                                          }

                                                                                                                          export async function GET(req: NextRequest) {
                                                                                                                            const token = req.cookies.get("token")?.value;
                                                                                                                              if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
                                                                                                                                const decoded: any = await verifyToken(token);
                                                                                                                                  
                                                                                                                                    const assignments = await prisma.courseAssignment.findMany({
                                                                                                                                        where: { userId: decoded.id },
                                                                                                                                            include: { course: true }
                                                                                                                                              });
                                                                                                                                                return NextResponse.json(assignments);
                                                                                                                                                }