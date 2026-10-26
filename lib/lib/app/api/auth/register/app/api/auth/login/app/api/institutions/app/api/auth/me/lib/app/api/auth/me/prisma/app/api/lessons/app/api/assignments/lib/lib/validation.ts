import { z } from 'zod'

export const classroomValidation = z.object({
  name: z.string().min(2).max(50),
  level: z.string().min(2).max(50),
  academicYear: z.string().regex(/^\d{4}\/\d{4}$/, 'Use 2025/2026 format'),
  capacity: z.number().min(1).max(200),
})

export const courseValidation = z.object({
  title: z.string().min(3).max(200),
  code: z.string().min(2).max(20).regex(/^[A-Z0-9-]+$/, 'Code must be like MTH101, ENG-JSS1'),
  level: z.string().min(2),
})

export const assignmentValidation = z.object({
  title: z.string().min(3).max(200),
  description: z.string().max(5000).optional(),
  maxScore: z.number().min(1).max(1000),
  dueDate: z.string().optional(),
})

export const submissionValidation = z.object({
  content: z.string().max(10000).optional(),
  fileUrl: z.string().url().optional(),
})

export const joinValidation = z.object({
  inviteCode: z.string().min(4).max(20),
})

export function sanitizeText(input: string): string {
  return input.replace(/<script.*?>.*?<\/script>/gi, '').trim()
}
