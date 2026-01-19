export type UserRole = 'admin' | 'instructor' | 'student'

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: UserRole
  avatar?: string
}

export interface LoginCredentials {
  email: string
  password: string
}
