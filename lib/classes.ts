export type ClassRoom = { id: string; schoolCode: string; name: string; teacherId?: string; createdAt: string };
export type Subject = { id: string; schoolCode: string; classId: string; name: string; teacherId?: string };
export function createClass(schoolCode: string, name: string): ClassRoom {
  return { id: "CLS-"+Date.now(), schoolCode, name, createdAt: new Date().toISOString() };
}
export function createSubject(schoolCode: string, classId: string, name: string): Subject {
  return { id: "SUB-"+Date.now(), schoolCode, classId, name };
}
export function canManageClass(role: string): boolean { return ["super","higher","admin","school-owner","teacher"].includes(role); }
export function canAssignTeacher(role: string): boolean { return ["super","higher","admin","school-owner"].includes(role); }
