# TOORIS Security Design - Stage 1

## Overview
Secure by default, institution-isolated, Africa-first.

## 1. Authentication
- NextAuth.js + JWT
- Passwords: bcrypt hash (12 rounds)
- JWT_SECRET 32+ chars, stored in .env (never commit)
- Refresh token rotation

## 2. Authorization
- RBAC: SUPER_ADMIN > INSTITUTION_ADMIN > TEACHER > STUDENT
- Middleware checks institutionId on every request
- Server-side validation for every protected route

## 3. Data Protection
- .env never committed (.gitignore)
- .env.example has placeholders only
- Input sanitization: trim + strip < > " '
- SQL Injection: Protected by Prisma (no raw SQL)

## 4. Institution Isolation
- Rule: School A cannot read School B data
- Enforcement: WHERE institutionId in all queries
- Tested in Stage 2

## 5. API Security
- Rate limiting: 100 req/min (Stage 2 with Redis)
- CORS: WEB_URL only
- Helmet headers (Stage 2)

## 6. Secrets Checklist
- [ ] DATABASE_URL in .env only
- [ ] JWT_SECRET strong random
- [ ] No secrets in GitHub
- [ ] .env.example has fake values

## Stage 1 Status: IMPLEMENTED (basic), TESTING in Stage 2
