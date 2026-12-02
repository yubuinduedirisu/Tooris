# TOORIS LAUNCH CHECKLIST
1. PUSH: git add . && git commit -m "TOORIS v1.0 Launch" && git push
2. VERCEL: Go to vercel.com -> New Project -> Import your GitHub repo -> Deploy
3. ENV IN VERCEL (Settings -> Environment Variables):
   DATABASE_URL=postgresql://... (from Neon.tech or Supabase - FREE)
   JWT_SECRET=your-long-random-secret-change-this
   NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
4. DB: In Vercel Terminal or locally: npx prisma db push
5. ADMIN: node scripts/create-admin.js admin@tooris.ng YourPassword123!
   Then login at https://your-app.vercel.app/login
6. TEST LIVE:
   / -> Homepage
   /gateway -> Gateway
   /register -> Create student
   /dashboard -> Dashboard
   /api/health -> Should say {"status":"UP","db":"OK"}
7. PAYSTACK (after launch, before taking money):
   Sign up paystack.com -> Get Test Keys -> Add to Vercel Env -> Connect in app/api/payments
   Test with N100, then switch to Live Keys
8. DONE: Share link with 1 school for pilot
