import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const ProjectSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  images: z.array(z.string()).optional(),
  link: z.string().url().optional(),
  featured: z.boolean().optional(),
  order: z.number().int().optional()
})

export async function GET() {
  const projects = await prisma.project.findMany({
    orderBy: { order: 'asc' }
  })
  return Response.json(projects)
}

export async function POST(req: Request) {
  const json = await req.json()
  const parsed = ProjectSchema.safeParse(json)
  if (!parsed.success) {
    return Response.json({ error: parsed.error.flatten() }, { status: 400 })
  }
  const project = await prisma.project.create({ data: parsed.data })
  return Response.json(project)
}
