# TOORIS Testing Strategy

## Levels
- Unit: shared, validation
- Integration: API + DB
- E2E: Register, Login, Enroll
- Security: Institution isolation

## Tools: Vitest, Supertest

## Stage 1 Checks
- npm install works
- npm run dev works

## Stage 2 Checks
- Auth tests
- Isolation: School A cannot read School B
