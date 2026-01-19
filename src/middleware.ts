// Middleware pour protéger les routes

import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export default withAuth(
  function middleware(req: NextRequest & { nextauth: { token: any } }) {
    const token = req.nextauth.token
    const pathname = req.nextUrl.pathname

    // Routes protégées par rôle
    if (pathname.startsWith('/dashboard/admin')) {
      if (token?.roleId !== 1) {
        return NextResponse.redirect(new URL('/dashboard/student', req.url))
      }
    }

    if (pathname.startsWith('/dashboard/instructor')) {
      if (token?.isInstructor !== true && token?.roleId !== 1) {
        return NextResponse.redirect(new URL('/dashboard/student', req.url))
      }
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        // Routes publiques
        const publicPaths = ['/login', '/signup', '/', '/verify-email', '/api']
        const pathname = req.nextUrl.pathname
        
        if (publicPaths.some(path => pathname.startsWith(path))) {
          return true
        }

        // Routes protégées nécessitent un token
        return !!token
      },
    },
    pages: {
      signIn: '/login',
    },
  }
)

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/admin/:path*',
    '/instructor/:path*',
  ],
}
