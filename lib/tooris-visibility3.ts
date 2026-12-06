export function filterBySchool<T extends { schoolCode?: string }>(items: T[], viewerSchool: string | undefined, viewerRole: string): T[] {
  if(viewerRole==="super" || viewerRole==="higher") return items;
  return items.filter((i: any) => !i.schoolCode || i.schoolCode===viewerSchool);
}
export function hidePrivateFields(data: Record<string, any>, viewerId: string, ownerId: string, viewerRole: string): Record<string, any> {
  if(viewerId===ownerId) return data;
  if(viewerRole==="super" || viewerRole==="higher") return data;
  const { email, phone, ...rest } = data;
  return rest;
}
