// TEST 2: Institutional Isolation
console.log("=== TEST 2: Institutional Isolation ===");
const fs = require('fs');
const files = ['middleware.ts','app/api/courses/route.ts','lib/auth.ts'];
let hasInstitutionCheck = false;
files.forEach(f=>{
  try{
    const c = fs.readFileSync(f,'utf8');
    if(c.includes('institutionId')) hasInstitutionCheck=true;
  }catch(e){}
});
if(!hasInstitutionCheck){
  console.log("❌ FAIL: No institutionId check found anywhere - isolation missing");
  console.log("Expected: Every query must have WHERE institutionId = user.institutionId");
} else {
  console.log("✅ PASS: institutionId check exists");
}
