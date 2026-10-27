/**
 * Tooris Shared Utilities
 * Secure helpers for all packages
 */

export function generateId(): string {
  return Math.random().toString(36).substring(7);
}

export function sanitizeInput(input: string): string {
  return input.trim().replace(/[<>"']/g, '');
}

export function formatDate(date: Date = new Date()): string {
  return date.toISOString().split('T')[0];
}

export const ROLES = {
  STUDENT: 'student',
  TEACHER: 'teacher',
  ADMIN: 'admin',
  PARENT: 'parent'
} as const;
