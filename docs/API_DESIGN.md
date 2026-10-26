# API Design - Stage 1

Base URL: /api/v1

## Standards
- REST, JSON
- Version in URL: /api/v1/
- Auth: Bearer JWT in Authorization header
- Institution isolation: institutionId from membership, not user input
- Validation: Zod in lib/validation
- Errors: { error, code, details? }

## Planned Routes - Stage 2
POST /api/v1/auth/register
POST /api/v1/auth/login
POST /api/v1/auth/logout
POST /api/v1/auth/refresh
POST /api/v1/auth/forgot-password
POST /api/v1/auth/verify-email

GET /api/v1/users/me
GET /api/v1/institutions
POST /api/v1/institutions
GET /api/v1/memberships

## Security Rules
- Every protected route checks session + role + institution
- Rate limit: auth 5 req/min, others 100 req/min
- No IDOR: Check ownership in backend
