export type Enrollment = { id: string; studentId: string; schoolCode: string; classId: string; joinedAt: string };
export function enrollStudent(studentId: string, schoolCode: string, classId: string): Enrollment {
  return { id: "ENR-"+Date.now(), studentId, schoolCode, classId, joinedAt: new Date().toISOString() };
}
export function canEnroll(role: string): boolean { return ["super","higher","admin","school-owner","teacher"].includes(role); }
export function canViewClass(role: string, schoolCode: string, userSchoolCode?: string): boolean {
  if(role==="super" || role==="higher") return true;
  return schoolCode===userSchoolCode;
}
