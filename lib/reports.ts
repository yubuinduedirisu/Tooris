export type ReportType = "user"|"post"|"comment"|"listing"|"chat"|"business";
export type ReportStatus = "open"|"reviewed"|"resolved"|"dismissed";
export type Report = { id: string; reporterId: string; type: ReportType; targetId: string; reason: string; status: ReportStatus; createdAt: string };
export function createReport(reporterId: string, type: ReportType, targetId: string, reason: string): Report | null {
  if(reporterId===targetId) return null;
  return { id: "RPT-"+Date.now(), reporterId, type, targetId, reason, status: "open", createdAt: new Date().toISOString() };
}
export function canReviewReport(role: string): boolean { return ["super","higher","admin"].includes(role); }
export function canResolveReport(role: string): boolean { return ["super","higher","admin"].includes(role); }
