// TOORIS MASTER PLAN - COMPLETE USER CONTROL
export type Role = "student"|"teacher"|"parent"|"guardian"|"guarantor"|"staff"|"academic"|"non-academic"|"dept-head"|"institution-admin"|"higher-authority"|"super-authority"|"business-owner"|"business-admin"|"business-employee"|"approved-user";

export const ROLES: Record<Role, {label:string, canSee:string[], cannotSee:string[], canManage:string[]}> = {
  "student": {label:"Student / Learner", canSee:["Own Profile","Own Institution","Own Classes","Own Results","Own Materials","Own Assignments","Announcements","Marketplace"], cannotSee:["Other Students Records","Other Institutions","Admin Dashboard","Staff Info"], canManage:["Own Profile"]},
  "teacher": {label:"Teacher", canSee:["Own Profile","Approved Institutions","Assigned Classes","Assigned Students","Subjects","Teaching Materials"], cannotSee:["Unassigned Classes","Other Institutions Private","Admin Info"], canManage:["Assignments","Assessments"]},
  "parent": {label:"Parent", canSee:["Own Profile","Verified Children","Progress","Attendance","Assessment Summary","Announcements"], cannotSee:["Unrelated Students","Unverified Relationships","Admin"], canManage:["Own Profile"]},
  guardian: { label: "Guardian", canSee: ["Own Profile", "Verified Wards", "Progress", "Attendance"], cannotSee: ["Unrelated Students", "Unverified Relationships", "Admin"], canManage: ["Own Profile"] },
};
