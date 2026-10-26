# Database Design - Stage 1

## ORM: Prisma
Schema: prisma/schema.prisma
Migrations: prisma/migrations/

## Stage 2 Entities (Core)
- User: id, email, phone, passwordHash, name, verified, createdAt
- Institution: id, name, slug, type, createdAt
- Membership: userId, institutionId, role, status
- Role: SUPER_ADMIN, INSTITUTION_ADMIN, TEACHER, STUDENT, PARENT
- Session: id, userId, token, expiresAt
- AuditLog: id, actorId, action, target, institutionId, timestamp

## Stage 3 Entities (Learning)
- AcademicYear, Term, Class, Subject, Enrolment, Timetable
- Course, Module, Lesson, Resource
- Assessment, Question, Submission, Result
- ProgressEvent, Mastery

## Principles
- InstitutionId on every private record
- Soft delete where needed
- Indexes: userId, institutionId, email
- Never store plain password
- Audit log for sensitive changes
