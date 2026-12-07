import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const parentId = searchParams.get("parentId");
    if (!parentId) return NextResponse.json({ error: "parentId required" }, { status: 400 });
    const children = await prisma.user.findMany({ where: { parentId } as any, include: { enrollments: { include: { course: true } } } as any });
    return NextResponse.json({ success: true, children });
  } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}
