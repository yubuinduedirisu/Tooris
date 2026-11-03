// TEST 5: Correction 3 - sacguardianGuard() per API
console.log("=== TEST 5: sacguardianGuard() per API ===");
const fs = require('fs');
let apiExists = false;
try{ const list = fs.readdirSync('app/api'); apiExists = list.length>0; }catch(e){ apiExists=false; }
if(!apiExists){
  console.log("❌ FAIL: No API routes - app/api/courses/route.ts missing (Ghost Protection)");
} else {
  console.log(`Found APIs in app/api`);
}
const hasGuard = fs.existsSync('lib/sacguardianGuard.ts') || fs.existsSync('lib/sacguardian.ts') || fs.existsSync('lib/sacguardianGuard.js');
if(!hasGuard){
  console.log("❌ FAIL: sacguardianGuard() function missing - lib/sacguardianGuard.ts");
} else {
  console.log("✅ PASS: sacguardianGuard exists");
}
