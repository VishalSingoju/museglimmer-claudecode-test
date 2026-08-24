import { prisma } from '@/lib/prisma'

export default async function Home() {
  const featured = await prisma.project.findMany({
    where: { featured: true },
    orderBy: { order: 'asc' }
  })

  return (
    <div className="flex flex-col items-center p-12">
      <h1 className="text-4xl font-bold mb-8">Portfolio</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-4xl">
        {featured.map(p => (
          <div key={p.id} className="border p-4 rounded">
            <h2 className="text-xl font-semibold">{p.title}</h2>
            <p className="text-gray-600">{p.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
