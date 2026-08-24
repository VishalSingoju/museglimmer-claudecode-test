import { writeFile } from 'fs/promises'
import { join } from 'path'
import { existsSync, mkdirSync } from 'fs'

export async function POST(req: Request) {
  const form = await req.formData()
  const file = form.get('file') as File
  if (!file) return new Response('No file', { status: 400 })

  const buffer = Buffer.from(await file.arrayBuffer())
  const uploadDir = join(process.cwd(), 'public', 'uploads')
  if (!existsSync(uploadDir)) mkdirSync(uploadDir, { recursive: true })
  const path = join(uploadDir, file.name)
  await writeFile(path, buffer)
  return Response.json({ path: `/uploads/${file.name}` })
}
