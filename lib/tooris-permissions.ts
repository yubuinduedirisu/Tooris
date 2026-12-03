export type Action = "create"|"read"|"update"|"delete"|"ban"|"approve"|"verify"|"pay";
export function canDo(role: string, action: Action): boolean {
  if(role==="super") return true;
  if(role==="higher") return action!=="delete";
  if(role==="admin") return ["create","read","update","approve","verify"].includes(action);
  if(role==="school-owner") return ["create","read","update","approve"].includes(action);
  if(role==="business-owner") return ["create","read","update"].includes(action);
  if(role==="teacher") return ["create","read","update"].includes(action);
  if(role==="student" || role==="parent" || role==="guardian") return ["create","read"].includes(action);
  return action==="read";
}
export function canBan(role: string): boolean { return role==="super" || role==="higher"; }
export function canDelete(role: string): boolean { return role==="super"; }
