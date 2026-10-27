/**
 * Tooris Validation Package
 * Secure validation for educational platform
 */
import { ROLES } from '@tooris/shared';

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validateRole(role: string): boolean {
  return Object.values(ROLES).includes(role as any);
}

export function validatePassword(password: string): boolean {
  return password.length >= 8;
}

export function sanitizeInput(input: string): string {
  return input.trim().replace(/[<>"']/g, '');
}
