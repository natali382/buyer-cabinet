import { clsx, type ClassValue } from 'clsx'

/** Склейка классов с условиями: cn('a', isActive && 'b'). */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs)
}
