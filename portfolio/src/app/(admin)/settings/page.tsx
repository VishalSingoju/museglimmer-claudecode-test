'use client'

import { useEffect, useState } from 'react'

export default function SettingsPage() {
  const [about, setAbout] = useState('')

  useEffect(() => {
    fetch('/api/content/about').then(r=>r.json()).then(d=>setAbout(d.value ?? ''))
  }, [])

  const save = async () => {
    await fetch('/api/content/about', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ value: about })
    })
    alert('Saved')
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-4">Settings</h1>
      <label className="block mb-2 font-medium">About text</label>
      <textarea value={about} onChange={e=>setAbout(e.target.value)} className="border p-2 w-full h-40" />
      <button onClick={save} className="mt-3 bg-black text-white px-4 py-2 rounded">Save</button>
    </div>
  )
}
