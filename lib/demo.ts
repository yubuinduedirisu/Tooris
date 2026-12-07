export const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';
export const DEMO_CODE = '123456';
export function checkDemoCode(code:string){
  if(!isDemoMode) return {ok:false, reason:'DEMO DISABLED IN PRODUCTION - Use real server OTP'};
  if(code===DEMO_CODE) return {ok:true};
  return {ok:false, reason:'INVALID'};
}
