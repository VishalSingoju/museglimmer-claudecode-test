import { prisma } from '@/lib/prisma'

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await request.json()
  const project = await prisma.project.update({
    where: { id },
    data: body
  })
  return Response.json(project)
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  await prisma.project.delete({
    where: { id }
  })
  return Response.json({ success: true })
}
