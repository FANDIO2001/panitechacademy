// Configuration NextAuth (Auth.js v5)

import NextAuth, { NextAuthConfig } from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import Google from 'next-auth/providers/google'
import Facebook from 'next-auth/providers/facebook'
import LinkedIn from 'next-auth/providers/linkedin'
import { db } from '@/lib/db/connection'
import bcrypt from 'bcryptjs'

export const authOptions: NextAuthConfig = {
  providers: [
    // Provider Credentials (Email/Password)
    Credentials({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        // Rechercher l'utilisateur
        const user = await db.user.findUnique({
          where: { email: credentials.email },
          include: { role: true },
        })

        if (!user || !user.password) {
          return null
        }

        // Vérifier le mot de passe
        const isValidPassword = await bcrypt.compare(
          credentials.password,
          user.password
        )

        if (!isValidPassword) {
          return null
        }

        // Vérifier le statut
        if (user.status !== 1) {
          throw new Error('Votre compte est désactivé')
        }

        // Vérifier la vérification email
        if (user.verified !== '1') {
          throw new Error('Veuillez vérifier votre email avant de vous connecter')
        }

        // Retourner les données de l'utilisateur
        return {
          id: user.id.toString(),
          email: user.email || '',
          name: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
          image: user.image || null,
          roleId: user.roleId,
          isInstructor: user.isInstructor === 1,
        }
      },
    }),

    // Provider Google OAuth
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID || '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    }),

    // Provider Facebook OAuth
    Facebook({
      clientId: process.env.FACEBOOK_CLIENT_ID || '',
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET || '',
    }),

    // Provider LinkedIn OAuth
    LinkedIn({
      clientId: process.env.LINKEDIN_CLIENT_ID || '',
      clientSecret: process.env.LINKEDIN_CLIENT_SECRET || '',
    }),
  ],

  pages: {
    signIn: '/login',
    error: '/login',
  },

  callbacks: {
    async signIn({ user, account, profile }) {
      // Pour OAuth (Google, Facebook, LinkedIn)
      if (account?.provider === 'google' || account?.provider === 'facebook' || account?.provider === 'linkedin') {
        if (!user.email) {
          return false
        }

        // Chercher ou créer l'utilisateur
        let dbUser = await db.user.findUnique({
          where: { email: user.email },
        })

        if (!dbUser) {
          // Créer un nouvel utilisateur OAuth
          dbUser = await db.user.create({
            data: {
              email: user.email || '',
              firstName: user.name?.split(' ')[0] || '',
              lastName: user.name?.split(' ').slice(1).join(' ') || '',
              oauthProvider: account.provider,
              oauthUid: account.providerAccountId,
              image: user.image || null,
              roleId: 2, // Rôle User par défaut
              status: 1,
              verified: '1', // OAuth est automatiquement vérifié
              isInstructor: 0,
              dateAdded: Math.floor(Date.now() / 1000),
              lastModified: Math.floor(Date.now() / 1000),
              skills: '',
              paymentKeys: '[]',
              sessions: '',
            },
          })
        } else {
          // Mettre à jour les informations OAuth
          await db.user.update({
            where: { id: dbUser.id },
            data: {
              oauthProvider: account.provider,
              oauthUid: account.providerAccountId,
              image: user.image || dbUser.image,
              lastModified: Math.floor(Date.now() / 1000),
            },
          })
        }

        // Vérifier le statut
        if (dbUser.status !== 1) {
          return false
        }
      }

      return true
    },

    async jwt({ token, user, account }) {
      // Initial sign in
      if (user) {
        token.id = user.id
        token.roleId = (user as any).roleId
        token.isInstructor = (user as any).isInstructor
      }

      // Rafraîchir les données utilisateur depuis la DB si nécessaire
      if (token.id) {
        const dbUser = await db.user.findUnique({
          where: { id: parseInt(token.id as string) },
          include: { role: true },
        })

        if (dbUser) {
          token.roleId = dbUser.roleId || 2
          token.isInstructor = dbUser.isInstructor === 1
        }
      }

      return token
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
        session.user.roleId = token.roleId as number
        session.user.isInstructor = token.isInstructor as boolean
      }

      return session
    },
  },

  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 jours
  },

  secret: process.env.NEXTAUTH_SECRET,
}

// Export auth function and handlers for NextAuth v5
export const { auth, handlers, signIn, signOut } = NextAuth(authOptions)
