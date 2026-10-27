# TOORIS Testing Strategy - Stage 1

## Objective
Ensure reliable, secure learning platform before advanced features.

## Levels
1. Unit Tests: packages/shared, validation
2. Integration: API routes, DB isolation
3. E2E: Registration, Login, Enrollment
4. Security: Institution isolation tests (CRITICAL)

## Tools
- Vitest / Jest
- Supertest for API
- Prisma test DB

## Stage 1 Checks (Must Pass)
- npm install works
- npm run dev works
- npm run lint (Stage 2)
- npm run typecheck (Stage 2)
- Institution A cannot read Institution B data (Stage 2)

## Test Data
Use separate TEST_DATABASE_URL
Never use production data

## Acceptance
- All auth tests pass (Stage 2)
- Isolation tests pass (Stage 2)
- No secrets in tests

Status: PLANNED for Stage 2 implementation
