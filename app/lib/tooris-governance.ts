// TOORIS STRICT GOVERNING DIRECTIVE - DO NOT MIX FACES
export type Face = "face1"|"face2"|"face3";
export type Role = "visitor"|"new"|"existing"|"student"|"teacher"|"staff"|"institution_admin"|"business"|"section_member"|"head_of_section"|"001";
export type CodeType = "face1_admission"|"face2_server_registration"|"face3_admission"|"face3_registration";
export const CODE_AUTHORITY: Record<CodeType,string> = {
  face1_admission: "FACE 1 - TOORIS Community - Design + Authority",
  face2_server_registration: "FACE 2 - SERVER ONLY - Auto Generated - NOT Face1 / Face3",
  face3_admission: "FACE 3 - Server under Head of Section directive/design/terms",
  face3_registration: "FACE 3 - Server under Head of Section directive/design/terms",
};
export function canAccess(role:Role, action:string):boolean{
  if(role==="001") return true;
  if(action.includes("protected")||action.includes("phone")||action.includes("private")||action.includes("confidential")) return false;
  if(action.includes("supreme")||action.includes("global_config")||action.includes("privilege_assign")) return false;
  return true;
}
