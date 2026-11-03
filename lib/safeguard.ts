export function maskEmail(e:string){const [a,b]=e.split("@"); return a[0]+"***@"+b}
export function isChild(age?:number){return age!==undefined && age<18}
export function canAccessCourse(user:any,course:any){if(!user.consentGiven) return false; if(course.level==="ADULT" && user.isChild) return false; return true}
