// TEST 4: Correction 1 - Session Architecture
console.log("=== TEST 4: Session Architecture 15m + 7d ===");
const fs = require('fs');
const schema = fs.readFileSync('prisma/schema.prisma','utf8');
const hasSessions = schema.includes('model sessions') || schema.includes('model Session');
const hasRefresh = fs.readFileSync('.env','utf8').includes('REFRESH') || schema.includes('refreshToken');

if(!hasSessions){
  console.log("❌ FAIL: sessions table missing");
  console.log("Expected: accessToken 15m + refreshToken 7d + sessions table");
} else {
  console.log("✅ PASS: sessions table exists");
}
console.log(`Refresh token mechanism: ${hasRefresh ? 'FOUND' : '❌ MISSING'}`);
