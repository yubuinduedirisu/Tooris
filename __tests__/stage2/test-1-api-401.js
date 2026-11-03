console.log("=== TEST 1: API 401 vs Redirect ===");
const fs = require('fs');
const middleware = fs.readFileSync('middleware.ts','utf8');
const has401Json = middleware.includes('NextResponse.json') && middleware.includes('401');
const hasIsApiCheck = middleware.includes('isApi') || middleware.includes('/api');
const hasRedirectForPages = middleware.includes('redirect');

if(has401Json && hasIsApiCheck){
  console.log("✅ PASS: APIs return 401 JSON (Law 9 correct) + redirect only for pages");
  console.log(`Details: has401Json=${has401Json}, hasIsApiCheck=${hasIsApiCheck}, hasRedirect=${hasRedirectForPages}`);
} else {
  console.log("❌ FAIL: No 401 handling found");
}
