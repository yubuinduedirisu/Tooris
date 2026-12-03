// TOORIS - COMPLETE USER HIERARCHY & ROLES
// Hierarchy != Category != Portal. All 3 are separate.

export type Portal = "student" | "teacher" | "parent" | "staff" | "admin";

export type RoleId =
  | "founder" | "super_authority" | "system_admin" | "platform_admin" | "hierarchy_member"
  | "institution_admin" | "head_of_institution" | "head_of_section" | "admin_officer"
  | "teacher" | "academic_staff" | "non_academic_staff" | "admin_staff" | "business_personnel"
  | "student" | "parent"
  | "ordinary_user" | "community_member" | "approved_user";

export interface ToorisRole {
  id: RoleId;
  title: string;
  level: number; // 1 = highest, 19 = lowest
  group: "PLATFORM" | "INSTITUTION" | "PROFESSIONAL" | "LEARNING" | "OTHER";
  portal: Portal;
  canManageUsers: boolean;
  canManageInstitution: boolean;
  canManagePlatform: boolean;
  canViewReports: boolean;
  description: string;
}

export const ROLES: Record<RoleId, ToorisRole> = {
  // 1. PLATFORM-LEVEL
  founder: { id: "founder", title: "Founder / Super Administrator", level: 1, group: "PLATFORM", portal: "admin", canManageUsers: true, canManageInstitution: true, canManagePlatform: true, canViewReports: true, description: "Platform Owner - Full control" },
  super_authority: { id: "super_authority", title: "Super Authority", level: 2, group: "PLATFORM", portal: "admin", canManageUsers: true, canManageInstitution: true, canManagePlatform: true, canViewReports: true, description: "Delegated platform authority" },
  system_admin: { id: "system_admin", title: "System Administrator", level: 3, group: "PLATFORM", portal: "admin", canManageUsers: true, canManageInstitution: true, canManagePlatform: true, canViewReports: true, description: "System & technical control" },
  platform_admin: { id: "platform_admin", title: "Platform Administrator", level: 4, group: "PLATFORM", portal: "admin", canManageUsers: true, canManageInstitution: true, canManagePlatform: false, canViewReports: true, description: "Platform day-to-day admin" },
  hierarchy_member: { id: "hierarchy_member", title: "Other Authorised Hierarchy Member", level: 5, group: "PLATFORM", portal: "admin", canManageUsers: false, canManageInstitution: false, canManagePlatform: false, canViewReports: true, description: "Authorised hierarchy member" },

  // 2. INSTITUTION-LEVEL
  institution_admin: { id: "institution_admin", title: "Institution Administrator", level: 6, group: "INSTITUTION", portal: "admin", canManageUsers: true, canManageInstitution: true, canManagePlatform: false, canViewReports: true, description: "Manages one institution" },
  head_of_institution: { id: "head_of_institution", title: "Head of Institution", level: 7, group: "INSTITUTION", portal: "admin", canManageUsers: true, canManageInstitution: true, canManagePlatform: false, canViewReports: true, description: "Principal / Head / Proprietor" },
  head_of_section: { id: "head_of_section", title: "Head of Section / Department", level: 8, group: "INSTITUTION", portal: "staff", canManageUsers: false, canManageInstitution: false, canManagePlatform: false, canViewReports: true, description: "HOD / Head of Section" },
  admin_officer: { id: "admin_officer", title: "Other Authorised Administrative Officer", level: 9, group: "INSTITUTION", portal: "staff", canManageUsers: false, canManageInstitution: false, canManagePlatform: false, canViewReports: true, description: "Administrative officer" },

  // 3. PROFESSIONAL
  teacher: { id: "teacher", title: "Teacher / Lecturer", level: 10, group: "PROFESSIONAL", portal: "teacher", canManageUsers: false, canManageInstitution: false, canManagePlatform: false, canViewReports: true, description: "Curriculum, lessons, assessments" },
  academic_staff: { id: "academic_staff", title: "Academic Staff", level: 11, group: "PROFESSIONAL", portal: "teacher", canManageUsers: false, canManageInstitution: false, canManagePlatform: false, canViewReports: true, description: "Academic staff" },
  non_academic_staff: { id: "non_academic_staff", title: "Non-Academic Staff", level: 12, group: "PROFESSIONAL", portal: "staff", canManageUsers: false, canManageInstitution: false, canManagePlatform: false, canViewReports: false, description: "Non-academic duties" },
  admin_staff: { id: "admin_staff", title: "Administrative Staff", level: 13, group: "PROFESSIONAL", portal: "staff", canManageUsers: false, canManageInstitution: false, canManagePlatform: false, canViewReports: false, description: "Admin staff duties" },
  business_personnel: { id: "business_personnel", title: "Business Personnel", level: 14, group: "PROFESSIONAL", portal: "staff", canManageUsers: false, canManageInstitution: false, canManagePlatform: false, canViewReports: true, description: "Business / finance personnel" },

  // 4. LEARNING
  student: { id: "student", title: "Student / Learner", level: 15, group: "LEARNING", portal: "student", canManageUsers: false, canManageInstitution: false, canManagePlatform: false, canViewReports: false, description: "Classrooms, courses, exams" },
  parent: { id: "parent", title: "Parent / Guardian", level: 16, group: "LEARNING", portal: "parent", canManageUsers: false, canManageInstitution: false, canManagePlatform: false, canViewReports: true, description: "Children progress & reports" },

  // 5. OTHER
  ordinary_user: { id: "ordinary_user", title: "Ordinary Registered User", level: 17, group: "OTHER", portal: "student", canManageUsers: false, canManageInstitution: false, canManagePlatform: false, canViewReports: false, description: "Registered user" },
  community_member: { id: "community_member", title: "Community Member", level: 18, group: "OTHER", portal: "student", canManageUsers: false, canManageInstitution: false, canManagePlatform: false, canViewReports: false, description: "Community access" },
  approved_user: { id: "approved_user", title: "Other Approved User", level: 19, group: "OTHER", portal: "student", canManageUsers: false, canManageInstitution: false, canManagePlatform: false, canViewReports: false, description: "Approved guest access" },
};

export const PORTALS: Record<Portal, { title: string; path: string; desc: string }> = {
  student: { title: "Student Portal", path: "/student", desc: "Classrooms, courses, lessons and examinations" },
  teacher: { title: "Teacher Portal", path: "/teacher", desc: "Curriculum, lessons, students and assessments" },
  parent: { title: "Parent Portal", path: "/parent", desc: "Children's progress, attendance and reports" },
  staff: { title: "Staff Portal", path: "/staff", desc: "Assigned offices, duties and responsibilities" },
  admin: { title: "Administrator Portal", path: "/admin", desc: "Authorised institutional management" },
};

export function canAccess(role: RoleId, portal: Portal): boolean {
  return ROLES[role].portal === portal || ROLES[role].level <= 5;
}
export function getPortalForRole(role: RoleId): Portal {
  return ROLES[role].portal;
}

// BATCH 3 - Normalize legacy uppercase roles -> new RoleId
export function normalizeRole(r: any): RoleId {
  if (!r) return "approved_user";
  const m: Record<string, RoleId> = {
    "SUPREME_AUTHORITY": "super_authority",
    "SUPER_ADMIN": "system_admin",
    "SUPERADMIN": "system_admin",
    "ADMIN": "platform_admin",
    "FOUNDER": "founder",
    "SYSTEM_ADMIN": "system_admin",
    "PLATFORM_ADMIN": "platform_admin",
    "HIERARCHY_MEMBER": "hierarchy_member",
    "INSTITUTION_ADMIN": "institution_admin",
    "HEAD_OF_INSTITUTION": "head_of_institution",
    "HEAD_OF_SECTION": "head_of_section",
    "ADMIN_OFFICER": "admin_officer",
    "TEACHER": "teacher",
    "ACADEMIC_STAFF": "academic_staff",
    "NON_ACADEMIC_STAFF": "non_academic_staff",
    "ADMIN_STAFF": "admin_staff",
    "BUSINESS_PERSONNEL": "business_personnel",
    "STUDENT": "student",
    "PARENT": "parent",
    "ORDINARY_USER": "ordinary_user",
    "COMMUNITY_MEMBER": "community_member",
    "APPROVED_USER": "approved_user",
    "GUARDIAN": "parent",
    "SECURITY_AGENT": "hierarchy_member",
  };
  const k = String(r).trim();
  if ((m as any)[k]) return (m as any)[k];
  const low = k.toLowerCase() as RoleId;
  return (Object.keys(ROLES).includes(low) ? low : "approved_user") as RoleId;
}
