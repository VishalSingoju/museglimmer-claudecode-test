'use client'

import { useState } from 'react'

type Project = {
  id: string
  title: string
  description: string
  techTags: string[]
  images: string[]
  link?: string | null
  featured: boolean
  createdAt: string
}

export default function ProjectList({ initialProjects }: { initialProjects: Project[] }) {
  const [projects, setProjects] = useState<Project[]>(initialProjects)

  const handleDelete = async (id: string) => {
    if (!confirm('Delete project?')) return
    const res = await fetch(`/api/projects/${id}`, { method: 'DELETE' })
    if (res.ok) {
      setProjects(prev => prev.filter(p => p.id !== id))
    } else {
      alert('Failed to delete')
    }
  }

  const handleEdit = (project: Project) => {
    alert(`Edit ${project.title} - implementation pending`)
  }

  return (
    <div className="space-y-4">
      {projects.length === 0 && <p className="text-gray-600">No projects yet.</p>}
      {projects.map(project => (
        <div key={project.id} className="bg-white p-4 rounded-lg shadow flex justify-between items-start">
          <div>
            <h3 className="font-semibold text-lg">{project.title}</h3>
            <p className="text-sm text-gray-600 line-clamp-2">{project.description}</p>
            {project.featured && <span className="inline-block mt-1 text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded">Featured</span>}
          </div>
          <div className="flex gap-2">
            <button onClick={() => handleEdit(project)} className="px-3 py-1 text-sm border rounded hover:bg-gray-50">Edit</button>
            <button onClick={() => handleDelete(project.id)} className="px-3 py-1 text-sm border rounded hover:bg-red-50 text-red-600">Delete</button>
          </div>
        </div>
      ))}
    </div>
  )
}
