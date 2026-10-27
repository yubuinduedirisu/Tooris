# TOORIS Database Design

## Stack: PostgreSQL + Prisma
Multi-tenant by institutionId.

## Core Tables
- User: id, email, passwordHash, role, institutionId
- Institution: id, name, domain
- Course: id, title, institutionId, teacherId
- Enrollment: id, userId, courseId, progress

## Principles
- Institution Isolation
- Soft Delete
- Audit Log
