// Shared types and utilities for Tooris
export const ROLES = ['student', 'teacher', 'admin'] as const;
export type Role = typeof ROLES[number];

export function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

export * from './utils';
