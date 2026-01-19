import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db

// Helper pour parser les champs JSON stockés comme strings
export function parseJsonField<T>(field: string | null | undefined, defaultValue: T): T {
  if (!field) return defaultValue
  try {
    return JSON.parse(field) as T
  } catch {
    return defaultValue
  }
}

// Helper pour stringify les objets JSON
export function stringifyJsonField(field: unknown): string {
  return JSON.stringify(field)
}
