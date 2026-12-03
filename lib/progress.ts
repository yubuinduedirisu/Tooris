export function calcProgress(done:number, total:number){ if(!total) return 0; return Math.round((done/total)*100); }
