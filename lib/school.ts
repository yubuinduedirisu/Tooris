export type School = { id: string; name: string; code: string; ownerId: string; createdAt: string };
export function generateSchoolCode(name: string): string {
  const prefix = name.replace(/[^A-Za-z]/g,"").slice(0,3).toUpperCase().padEnd(3,"X");
  const rand = Math.floor(1000 + Math.random()*9000);
  return prefix+"-"+rand;
}
export function createSchool(name: string, ownerId: string): School {
  return { id: "SCH-"+Date.now(), name, code: generateSchoolCode(name), ownerId, createdAt: new Date().toISOString() };
}
export function canCreateSchool(role: string): boolean { return role==="super" || role==="school-owner" || role==="higher"; }
export function isValidSchoolCode(code: string): boolean { return /^[A-Z]{3}-\d{4}$/.test(code); }
