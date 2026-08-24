import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const ProjectUpdateSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().min(1).optional(),
  images: z.array(z.string()).optional(),
  link: z.string().url().optional(),
  featured: z.boolean().optional(),
  order: z.number().int().optional()
})

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const json = await req.json()
  const parsed = ProjectUpdateSchema.safeParse(json)
  if (!parsed.success) {
    return Response.json({ error: parsed.error.flatten() }, { status: 400 })
  }
  const project = await prisma.project.update({
    where: { id: params.id },
    data: parsed.data
  })
  return Response.json(project)
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  await prisma.project.delete({ where: { id: params.id } })
  return new Response(null, { status: 204 })
}
