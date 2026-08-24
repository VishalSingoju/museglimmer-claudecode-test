import { prisma } from '@/lib/prisma'

export async function POST(req: Request) {
  const { name, email, content } = await req.json()
  await prisma.message.create({
    data: { name, email, content }
  })
  return Response.json({ ok: true })
}
