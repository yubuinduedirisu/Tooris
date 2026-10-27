# TOORIS Database Design - Stage 1

## Overview
PostgreSQL + Prisma ORM. Multi-tenant by institutionId.

## Core Tables

### 1. User
- id (uuid, pk)
- email (unique)
- passwordHash
- role: SUPER_ADMIN, INSTITUTION_ADMIN, TEACHER, STUDENT, PARENT
- institutionId (fk, for isolation)
- createdAt, updatedAt

### 2. Institution
- id (uuid, pk)
- name
- domain
- settings (json)

### 3. Course
- id, title, description
- institutionId (fk)
- teacherId (fk)
- isPublished

### 4. Enrollment
- id, userId, courseId, progress (0-100), completed

### 5. Session / Auth
- Managed by NextAuth, JWT + Refresh Token

## Principles
1. **Institution Isolation:** Every query WHERE institutionId = currentInstitution
2. **Soft Delete:** deletedAt field, not hard delete
3. **Audit Log:** All critical actions logged
4. **Indexes:** email, institutionId, courseId

## Migrations
Located in `prisma/migrations/`
Run: `npx prisma migrate dev`

## Stage 1 Acceptance
- prisma/schema.prisma exists
- DB connects via DATABASE_URL
- Migrations run without error
