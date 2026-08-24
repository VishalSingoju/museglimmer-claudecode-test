import { prisma } from '@/lib/prisma'

export async function GET() {
  const projects = await prisma.project.findMany({
    orderBy: { order: 'asc' }
  })
  return Response.json(projects)
}

export async function POST(request: Request) {
  const body = await request.json()
  const project = await prisma.project.create({ data: body })
  return Response.json(project, { status: 201 })
}
