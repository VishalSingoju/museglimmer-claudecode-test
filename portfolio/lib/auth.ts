import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'
export const authOptions = {
  providers: [CredentialsProvider({
    name: 'Credentials',
    credentials: { email: {}, password:{} },
    async authorize(creds){ const user = await prisma.adminUser.findUnique({where:{email:creds?.email}}); if(user && bcrypt.compareSync(creds?.password||'',user.passwordHash)){ return {id:user.id,email:user.email} } return null }
  })],
  session:{strategy:'jwt'}
}
