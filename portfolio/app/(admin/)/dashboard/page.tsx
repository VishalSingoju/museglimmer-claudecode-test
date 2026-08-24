import { prisma } from '@/lib/prisma'
import ProjectForm from '@/components/ProjectForm'
import ProjectList from '@/components/ProjectList'

export default async function AdminDashboardPage() {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: 'desc' }
  })

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
      <ProjectForm />
      <h2 className="text-2xl font-semibold mb-4">Projects</h2>
      <ProjectList initialProjects={projects} />
    </div>
  )
}
