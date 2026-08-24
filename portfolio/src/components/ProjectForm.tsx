'use client'

import { useState } from 'react'

type Props = {
  initial?: {
    id?: string
    title?: string
    description?: string
    link?: string
    images?: string[]
    featured?: boolean
    order?: number
  }
  onSuccess?: () => void
}

export default function ProjectForm({ initial, onSuccess }: Props) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [description, setDescription] = useState(initial?.description ?? '')
  const [link, setLink] = useState(initial?.link ?? '')
  const [featured, setFeatured] = useState(initial?.featured ?? false)
  const [order, setOrder] = useState(initial?.order?.toString() ?? '0')
  const [error, setError] = useState('')
  const [images, setImages] = useState<string[]>(initial?.images ?? [])
  const [toast, setToast] = useState<string | null>(null)

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const fd = new FormData()
    fd.append('file', file)
    const res = await fetch('/api/upload', { method: 'POST', body: fd })
    const data = await res.json()
    setImages(prev => [...prev, data.path])
    setToast('Image uploaded')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const payload = {
      title,
      description,
      link: link || undefined,
      featured,
      order: Number(order) || 0,
      images
    }
    const res = await fetch(initial?.id ? `/api/projects/${initial.id}` : '/api/projects', {
      method: initial?.id ? 'PATCH' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    if (!res.ok) {
      const data = await res.json()
      setError(JSON.stringify(data.error || data))
      return
    }
    onSuccess?.()
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="space-y-3 border p-4 rounded">
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" className="border p-2 w-full" required />
        <textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="Description" className="border p-2 w-full" required />
        <input value={link} onChange={e=>setLink(e.target.value)} placeholder="Link URL" className="border p-2 w-full" />
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={featured} onChange={e=>setFeatured(e.target.checked)} />
          Featured
        </label>
        <input value={order} onChange={e=>setOrder(e.target.value)} placeholder="Order" type="number" className="border p-2 w-full" />
        <input type="file" accept="image/*" onChange={handleFile} />
        {images.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {images.map(img => <img key={img} src={img} alt="" className="h-16 w-16 object-cover border" />)}
          </div>
        )}
        {error && <p className="text-red-600">{error}</p>}
        <button className="bg-black text-white px-4 py-2 rounded">{initial?.id ? 'Update' : 'Create'}</button>
      </form>
      {toast && <div className="mt-2 text-sm text-green-600">{toast}</div>}
    </div>
  )
}
