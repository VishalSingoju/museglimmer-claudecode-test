import { prisma } from '@/lib/prisma'
import Link from 'next/link'

export default async function ProjectsPage() {
  const projects = await prisma.project.findMany({ orderBy: { order: 'asc' } })
  return (
    <div className="p-12">
      <h1 className="text-3xl font-bold mb-6">Projects</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map(p => (
          <div key={p.id} className="border p-4 rounded">
            <h2 className="text-xl font-semibold">{p.title}</h2>
            <p>{p.description}</p>
            {p.link && <Link href={p.link} className="text-blue-600">View</Link>}
          </div>
        ))}
      </div>
    </div>
  )
}
