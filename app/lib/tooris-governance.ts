// TOORIS - ALL 14 CORRECTIONS FINAL
export const OWNER_ADMISSION = "001";
export const OWNER_REGISTRATION = "001";
export const REDIRECT_SECONDS = 60;
export function isOwner(a:string,r:string){ return a?.trim()==="001" && r?.trim()==="001"; }
export const REQUIRED_FIELDS = ["name","phone","email","admission","registration","age","sex","country","state"];
export const OPTIONAL_FIELDS = ["middle_name","passport","passport_number","passport_photo","marital","birthdate","prereg_birthdate","phone_alt","address2","note","comment","optional_box"];
export const COUNTRY_CODES: Record<string,string> = { "Nigeria":"+234","Ghana":"+233","Kenya":"+254","South Africa":"+27","USA":"+1","UK":"+44","India":"+91","Pakistan":"+92","Bangladesh":"+880","Cameroon":"+237","Niger":"+227","Chad":"+235","Benin":"+229","Togo":"+228" };
export const STATES: Record<string,string[]> = { "Nigeria":["Sokoto","Lagos","Kano","Kaduna","Abuja FCT","Katsina","Borno","Oyo","Rivers","Enugu"], "Ghana":["Accra","Kumasi","Takoradi","Tamale"], "Kenya":["Nairobi","Mombasa","Kisumu"], "USA":["California","Texas","New York","Florida"], "UK":["London","Manchester","Birmingham"], "India":["Delhi","Mumbai","Kolkata"] };
export function calcAge(b:string){ if(!b) return null; const d=new Date(b); const n=new Date(); let a=n.getFullYear()-d.getFullYear(); const m=n.getMonth()-d.getMonth(); if(m<0||(m===0&&n.getDate()<d.getDate())) a--; return a; }
export function checkAll(data:any){
  const r:any={errors:[],flags:[],allow:true};
  const missing=REQUIRED_FIELDS.filter(f=>!data[f]||String(data[f]).trim()==="");
  if(missing.length>0) r.errors.push("Missing MUST: "+missing.join(", "));
  const exp=COUNTRY_CODES[data.country];
  if(data.country&&data.phone_code&&exp&&data.phone_code!==exp){ r.errors.push("Phone Code Mismatch - Country "+data.country+" = "+exp+" but you chose "+data.phone_code+" - Must match"); r.allow=false; }
  if(data.country&&data.state&&STATES[data.country]&&!STATES[data.country].includes(data.state)){ r.errors.push("State Mismatch - State "+data.state+" does NOT belong to Country "+data.country); r.allow=false; }
  if(data.birthdate&&data.age){ const c=calcAge(data.birthdate); if(c!==null&&Number(data.age)!==c){ r.errors.push("Age mismatch - Birthdate "+data.birthdate+" = "+c+" years, you said "+data.age+" - Age corrected to "+c); r.ageCorrected=c; } }
  if(data.prereg_birthdate&&data.birthdate&&data.prereg_birthdate!==data.birthdate){ r.flags.push("MISMATCH: Prereg "+data.prereg_birthdate+" vs User "+data.birthdate+" - Signify to Head of Section - Grant if Admission + Registration match"); }
  if(!data.country||!data.state) r.errors.push("Address MUST have at least Country + State / County");
  const finalAge=r.ageCorrected ?? Number(data.age);
  if(finalAge&&finalAge<17){ r.below17=true; r.below17Procedure="BELOW 17 PROCEDURE - Minor - Guardian / Head approval - Restricted"; }
  if(data.email&&!String(data.email).includes("@")) r.errors.push("Email invalid - Must contain @");
  return r;
}
export function validateForm(data:any){ const c=checkAll(data); return {ok:c.errors.length===0&&c.allow,missingRequired:c.errors,check:c}; }
export const CODE_AUTHORITY={face1_admission:"FACE 1 - TOORIS Community",face2_server_registration:"FACE 2 - SERVER ONLY",face3_admission:"FACE 3 - Server under Head of Section",face3_registration:"FACE 3 - Server under Head of Section"} as const;
