import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(creds) {
        if (!creds?.email || !creds?.password) return null
        const user = await prisma.adminUser.findUnique({
          where: { email: creds.email }
        })
        if (user && bcrypt.compareSync(creds.password, user.passwordHash)) {
          return { id: user.id, email: user.email }
        }
        return null
      }
    })
  ],
  session: { strategy: 'jwt' as const },
  pages: {
    signIn: '/admin/login'
  }
}
