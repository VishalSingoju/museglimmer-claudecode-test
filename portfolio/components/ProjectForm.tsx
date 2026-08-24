'use client'

import { useState } from 'react'

export default function ProjectForm() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [techTags, setTechTags] = useState('')
  const [images, setImages] = useState('')
  const [link, setLink] = useState('')
  const [featured, setFeatured] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const payload = {
        title,
        description,
        techTags: techTags.split(',').map(t => t.trim()).filter(Boolean),
        images: images.split(',').map(i => i.trim()).filter(Boolean),
        link: link || undefined,
        featured,
      }
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error('Failed to create')
      setTitle('')
      setDescription('')
      setTechTags('')
      setImages('')
      setLink('')
      setFeatured(false)
      window.location.reload()
    } catch (err) {
      console.error(err)
      alert('Failed to create project')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg shadow mb-8">
      <h2 className="text-xl font-semibold">New Project</h2>
      <div>
        <label className="block text-sm font-medium mb-1">Title</label>
        <input className="w-full border rounded px-3 py-2" value={title} onChange={e => setTitle(e.target.value)} required />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea className="w-full border rounded px-3 py-2" value={description} onChange={e => setDescription(e.target.value)} required />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Tech Tags (comma separated)</label>
        <input className="w-full border rounded px-3 py-2" value={techTags} onChange={e => setTechTags(e.target.value)} />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Images (comma separated URLs)</label>
        <input className="w-full border rounded px-3 py-2" value={images} onChange={e => setImages(e.target.value)} />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Link</label>
        <input className="w-full border rounded px-3 py-2" value={link} onChange={e => setLink(e.target.value)} />
      </div>
      <div className="flex items-center gap-2">
        <input type="checkbox" checked={featured} onChange={e => setFeatured(e.target.checked)} />
        <label className="text-sm">Featured</label>
      </div>
      <button type="submit" disabled={loading} className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800">
        {loading ? 'Creating...' : 'Create Project'}
      </button>
    </form>
  )
}
