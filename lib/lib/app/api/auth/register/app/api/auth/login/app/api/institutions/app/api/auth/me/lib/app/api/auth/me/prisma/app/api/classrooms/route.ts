generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}

enum Role {
  SUPER_ADMIN
  INSTITUTION_ADMIN
  TEACHER
  STUDENT
  PARENT
}

enum MembershipStatus {
  ACTIVE
  INVITED
  SUSPENDED
}

enum EnrollmentStatus {
  ACTIVE
  TRANSFERRED
  GRADUATED
  DROPPED
}

model User {
  id            String   @id @default(cuid())
  email         String   @unique
  phone         String?  @unique
  name          String
  passwordHash  String
  emailVerified Boolean  @default(false)
  phoneVerified Boolean  @default(false)
  avatarUrl     String?
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  
  memberships   Membership[]
  sessions      Session[]
  auditLogs     AuditLog[]
  taughtClassrooms Classroom[] @relation("ClassTeacher")
  enrollments   Enrollment[]
  submissions   Submission[]

  @@index([email])
}

model Institution {
  id          String   @id @default(cuid())
  name        String
  slug        String   @unique
  type        String
  logoUrl     String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  memberships Membership[]
  auditLogs   AuditLog[]
  classrooms  Classroom[]
  courses     Course[]

  @@index([slug])
}

model Membership {
  id            String           @id @default(cuid())
  userId        String
  institutionId String
  role          Role
  status        MembershipStatus @default(ACTIVE)
  joinedAt      DateTime         @default(now())

  user          User             @relation(fields: [userId], references: [id], onDelete: Cascade)
  institution   Institution      @relation(fields: [institutionId], references: [id], onDelete: Cascade)

  @@unique([userId, institutionId])
  @@index([userId])
  @@index([institutionId])
}

model Classroom {
  id              String   @id @default(cuid())
  name            String
  level           String
  section         String?
  academicYear    String
  capacity        Int      @default(40)
  institutionId   String
  classTeacherId  String?
  inviteCode      String   @unique @default(cuid())
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  institution     Institution @relation(fields: [institutionId], references: [id], onDelete: Cascade)
  classTeacher    User?       @relation("ClassTeacher", fields: [classTeacherId], references: [id])
  enrollments     Enrollment[]
  courses         Course[]

  @@index([institutionId])
  @@index([level])
  @@unique([institutionId, name, academicYear])
}

model Enrollment {
  id          String           @id @default(cuid())
  studentId   String
  classroomId String
  status      EnrollmentStatus @default(ACTIVE)
  enrolledAt  DateTime         @default(now())

  student     User      @relation(fields: [studentId], references: [id], onDelete: Cascade)
  classroom   Classroom @relation(fields: [classroomId], references: [id], onDelete: Cascade)

  @@unique([studentId, classroomId])
  @@index([studentId])
  @@index([classroomId])
}

model Course {
  id            String   @id @default(cuid())
  title         String
  code          String
  description   String?
  level         String
  institutionId String
  classroomId   String?
  teacherId     String?
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  institution   Institution @relation(fields: [institutionId], references: [id], onDelete: Cascade)
  classroom     Classroom?  @relation(fields: [classroomId], references: [id])
  lessons       Lesson[]
  assignments   Assignment[]

  @@index([institutionId])
  @@index([classroomId])
}

model Lesson {
  id        String   @id @default(cuid())
  title     String
  content   String?  @db.Text
  videoUrl  String?
  order     Int      @default(0)
  courseId  String
  createdAt DateTime @default(now())

  course    Course   @relation(fields: [courseId], references: [id], onDelete: Cascade)

  @@index([courseId])
}

model Assignment {
  id          String   @id @default(cuid())
  title       String
  description String?  @db.Text
  dueDate     DateTime?
  maxScore    Int      @default(100)
  courseId    String
  createdAt   DateTime @default(now())

  course      Course       @relation(fields: [courseId], references: [id], onDelete: Cascade)
  submissions Submission[]

  @@index([courseId])
}

model Submission {
  id           String   @id @default(cuid())
  assignmentId String
  studentId    String
  content      String?  @db.Text
  fileUrl      String?
  fileType     String?
  score        Int?
  feedback     String?  @db.Text
  submittedAt  DateTime @default(now())

  assignment   Assignment @relation(fields: [assignmentId], references: [id], onDelete: Cascade)
  student      User       @relation(fields: [studentId], references: [id], onDelete: Cascade)

  @@unique([assignmentId, studentId])
  @@index([studentId])
}

model Session {
  id        String   @id @default(cuid())
  userId    String
  token     String   @unique
  expiresAt DateTime
  createdAt DateTime @default(now())

  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
  @@index([token])
}

model AuditLog {
  id            String   @id @default(cuid())
  actorId       String
  action        String
  targetType    String?
  targetId      String?
  institutionId String?
  metadata      Json?
  timestamp     DateTime @default(now())

  actor         User     @relation(fields: [actorId], references: [id])
  institution   Institution? @relation(fields: [institutionId], references: [id])

  @@index([actorId])
  @@index([institutionId])
  @@index([timestamp])
  }
