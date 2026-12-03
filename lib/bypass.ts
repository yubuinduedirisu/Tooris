export const OWNER_EMAIL = "yubuinduedirisubolackmamerika@gmail.com";
export function isOwnerBypass(code:string){
  const saved = typeof window!=="undefined" ? localStorage.getItem("tooris_bypass_code") : null;
  const envCode = process.env.NEXT_PUBLIC_OWNER_BYPASS || "";
  return code === envCode || (saved && code === saved);
}
export function ownerBypassLogin(code:string){
  if(!isOwnerBypass(code)) return false;
  localStorage.setItem("tooris_owner", JSON.stringify({name:"Idirisu Bolack Yubuindu", email:OWNER_EMAIL, role:"OWNER", level:6, status:"APPROVED", bypass:true}));
  localStorage.setItem("tooris_face1", JSON.stringify({fullName:"Idirisu Bolack Yubuindu", email:OWNER_EMAIL, institution:"TOORIS - ALL", category:"Founder", role:"OWNER"}));
  return true;
}
export function changeBypass(newCode:string){ localStorage.setItem("tooris_bypass_code", newCode); }
