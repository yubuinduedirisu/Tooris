import { NextResponse } from 'next/server';
import { sacguardianGuard } from '@/lib/sacguardian-guard';
export async function GET(req: Request) {
  const guard = await sacguardianGuard(req, { requireInstitution: true });
  if (!guard.ok) {
    return NextResponse.json(
      { error: guard.error, code: guard.status === 401 ? 'UNAUTHORIZED' : 'FORBIDDEN' },
      { status: guard.status }
    );
  }
  const mockCourses = [
    { id: 'c1', title: 'Course 1', institutionId: guard.user.institutionId },
    { id: 'c2', title: 'Course 2', institutionId: guard.user.institutionId },
    { id: 'c3', title: 'Course 3', institutionId: guard.user.institutionId },
  ];
  return NextResponse.json({
    courses: mockCourses,
    institutionId: guard.user.institutionId,
    userId: guard.user.id,
    message: 'SACGUARDIAN guard passed'
  });
}
