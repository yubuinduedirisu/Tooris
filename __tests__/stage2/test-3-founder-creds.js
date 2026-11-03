console.log("=== TEST 3: Founder Independent Credentials ===");
const fs = require('fs');
const schema = fs.readFileSync('prisma/schema.prisma','utf8');
if(schema.includes('model founder_credentials') || schema.includes('founder_credentials')){
  console.log("✅ PASS: founder_credentials table exists");
} else {
  console.log("❌ FAIL: model founder_credentials missing");
}
const guard = fs.readFileSync('lib/sacguardianGuard.ts','utf8');
if(guard.includes('founder_credentials') && guard.includes('FOUNDER')){
  console.log("✅ PASS: Founder privilege check exists in sacguardianGuard (Law 6)");
} else {
  console.log("❌ FAIL: No founder privilege check in sacguardianGuard");
}
