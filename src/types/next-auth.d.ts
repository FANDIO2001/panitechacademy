// Types pour NextAuth

import { DefaultSession } from 'next-auth'

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      roleId: number
      isInstructor: boolean
    } & DefaultSession['user']
  }

  interface User {
    id: string
    roleId?: number
    isInstructor?: boolean
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string
    roleId: number
    isInstructor: boolean
  }
}
