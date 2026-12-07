export function filterSafeCourses(courses: any[], userAge?: number, isChild?: boolean) {
  if (isChild || (userAge !== undefined && userAge < 13)) return courses.filter((c: any) => c.isChildSafe !== false);
  return courses;
}
export function filterByLevel(courses: any[], level?: string) {
  if (!level || level === "ALL") return courses;
  return courses.filter((c: any) => c.level === level);
}
