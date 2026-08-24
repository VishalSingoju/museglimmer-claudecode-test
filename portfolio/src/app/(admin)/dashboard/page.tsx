'use client'

import { useEffect, useState } from 'react'
import ProjectForm from '@/components/ProjectForm'
import { useSession, signOut } from 'next-auth/react'

type Project = {
  id: string
  title: string
  description: string
  featured: boolean
  order: number
}

export default function Dashboard() {
  const { data: session } = useSession()
  const [projects, setProjects] = useState<Project[]>([])

  const load = async () => {
    const res = await fetch('/api/projects')
    const data = await res.json()
    setProjects(data)
  }

  useEffect(() => { load() }, [])

  const del = async (id: string) => {
    await fetch(`/api/projects/${id}`, { method: 'DELETE' })
    load()
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600">{session?.user?.email}</span>
          <button onClick={()=>signOut()} className="text-sm underline">Sign out</button>
        </div>
      </div>
      <ProjectForm onSuccess={load} />
      <div className="mt-8 space-y-2">
        {projects.map(p => (
          <div key={p.id} className="border p-3 rounded flex justify-between items-center">
            <div>
              <div className="font-semibold">{p.title}</div>
              <div className="text-sm text-gray-600">{p.description}</div>
            </div>
            <button onClick={()=>del(p.id)} className="text-red-600">Delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}
