import { prisma } from '@/lib/prisma'

export default async function AboutPage() {
  const content = await prisma.pageContent.findUnique({ where: { key: 'about' } })
  return (
    <div className="p-12 max-w-2xl">
      <h1 className="text-3xl font-bold mb-4">About</h1>
      <p>{content?.value ?? 'About text not set.'}</p>
    </div>
  )
}
