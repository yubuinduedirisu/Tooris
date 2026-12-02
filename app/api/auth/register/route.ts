import { NextResponse, NextRequest } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  try {
      const { email, password, accessCode } = await req.json();

          if (!email || !password || !accessCode) {
                return NextResponse.json(
                        { error: "Email, password and access code are required" },
                                { status: 400 }
                                      );
                                          }

                                              const existing = await (prisma as any).user.findUnique({ where: { email } });
                                                  if (existing) {
                                                        return NextResponse.json({ error: "User already exists" }, { status: 400 });
                                                            }

                                                                const codeRecord = await (prisma as any).accessCode.findUnique({
                                                                      where: { code: accessCode },
                                                                          });

                                                                              if (!codeRecord || codeRecord.status === "USED") {
                                                                                    return NextResponse.json(
                                                                                            { error: "Invalid or already used access code" },
                                                                                                    { status: 400 }
                                                                                                          );
                                                                                                              }

                                                                                                                  if (codeRecord.expiresAt && new Date() > codeRecord.expiresAt) {
                                                                                                                        return NextResponse.json({ error: "Access code expired" }, { status: 400 });
                                                                                                                            }

                                                                                                                                const hashed = await bcrypt.hash(password, 10);

                                                                                                                                    const user = await (prisma as any).user.create({
                                                                                                                                          data: { email, password: hashed, role: "STUDENT" },
                                                                                                                                              });

                                                                                                                                                  await (prisma as any).accessCode.update({
                                                                                                                                                        where: { code: accessCode },
                                                                                                                                                              data: { status: "USED", usedAt: new Date() },
                                                                                                                                                                  });

                                                                                                                                                                      return NextResponse.json({ success: true, userId: user.id });
                                                                                                                                                                        } catch (e: unknown) {
                                                                                                                                                                            console.log("Register error:", e);
                                                                                                                                                                                return NextResponse.json({ error: "Server error" }, { status: 500 });
                                                                                                                                                                                  }
                                                                                                                                                                                  }