import { prisma } from '@/lib/prisma'

export async function GET() {
  const content = await prisma.pageContent.upsert({
    where: { key: 'about' },
    update: {},
    create: { key: 'about', value: '' }
  })
  return Response.json(content)
}

export async function POST(req: Request) {
  const { value } = await req.json()
  const content = await prisma.pageContent.upsert({
    where: { key: 'about' },
    update: { value },
    create: { key: 'about', value }
  })
  return Response.json(content)
}
