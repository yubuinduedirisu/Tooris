export const OWNER_ADMISSION="001"; export const OWNER_REGISTRATION="001"; export const REDIRECT_SECONDS=60;
export function isOwner(a:string,r:string){ return a?.trim()==="001" && r?.trim()==="001"; }
export const REQUIRED_FIELDS=["fullname","email","admission","password","registration","phone","sex","country","town"];
export const COUNTRY_CODES:Record<string,string>={"Nigeria":"+234","Ghana":"+233","Kenya":"+254","USA":"+1","UK":"+44","India":"+91"};
export const TOWNS:Record<string,string[]>={"Nigeria":["Sokoto","Lagos","Kano","Kaduna","Abuja"],"Ghana":["Accra","Kumasi","Tamale"],"Kenya":["Nairobi","Mombasa"],"USA":["California","Texas"],"UK":["London","Manchester"],"India":["Delhi","Mumbai"]};
