import { z } from 'zod'

export const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain']
export const MAX_SIZE = 10 * 1024 * 1024 // 10MB

export function validateFile(file: { type: string; size: number; name: string }) {
  if (!ALLOWED_TYPES.includes(file.type)) {
    return { valid: false, error: `File type ${file.type} not allowed. Allowed: jpg, png, pdf, docx` }
  }
  if (file.size > MAX_SIZE) {
    return { valid: false, error: `File too large ${(file.size/1024/1024).toFixed(1)}MB > 10MB` }
  }
  // Block executable
  if (file.name.match(/\.(exe|sh|bat|js|php)$/i)) {
    return { valid: false, error: 'Executable files not allowed' }
  }
  return { valid: true }
}

export function getSecureFileName(originalName: string, userId: string) {
  const ext = originalName.split('.').pop()
  const safeName = originalName.replace(/[^a-zA-Z0-9.-]/g, '_')
  return `${userId}/${Date.now()}-${safeName}`
}

export const fileSchema = z.object({
  fileUrl: z.string().url(),
  fileType: z.string(),
  size: z.number().max(MAX_SIZE),
})
