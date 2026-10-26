# Testing Strategy - Stage 1

## Commands
npm run lint
npm run typecheck
npm test

## Levels
- Unit: lib/, utils
- Integration: API routes + DB
- Authz Test: Institution isolation MUST have tests!
  Example: Student A cannot access School B by changing ID

## Stage 1 Tests
- App installs
- App starts (npm run dev)
- Env separated
- Git works

## Stage 2 Tests (Next)
- Auth works
- RBAC enforced
- Isolation verified
- Unauthorized rejected

## Tools
- Jest / Vitest
- Prisma test DB
- Supertest for API
