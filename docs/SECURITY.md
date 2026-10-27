# TOORIS Security Design

## Auth
- NextAuth + JWT
- bcrypt 12 rounds

## RBAC
- SUPER_ADMIN > INSTITUTION_ADMIN > TEACHER > STUDENT

## Protection
- .env never committed
- Prisma protects SQL injection
