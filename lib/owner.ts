export const OWNER_EMAIL = "yubuinduedirisubolackmamerika@gmail.com";
export const OWNER_NAME = "Idirisu Bolack Yubuindu";
export const OWNER_ROLE = "OWNER";
export const OWNER_LEVEL = 6;
export function isOwner(email:string, level:number){ return email.toLowerCase()===OWNER_EMAIL.toLowerCase() && level===6; }
export function canAccessAll(user:{email:string;level:number;status:string}){ return user.status==="APPROVED" && isOwner(user.email, user.level); }
// Backend must check: if role==OWNER and email != OWNER_EMAIL -> REJECT. No self-promotion.
