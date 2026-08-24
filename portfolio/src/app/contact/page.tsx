'use client'

import { useState } from 'react'

export default function ContactPage() {
  const [status, setStatus] = useState('')

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.get('name'),
        email: form.get('email'),
        content: form.get('message')
      })
    })
    setStatus('Message sent')
    e.currentTarget.reset()
  }

  return (
    <div className="p-12 max-w-xl">
      <h1 className="text-3xl font-bold mb-4">Contact</h1>
      <form onSubmit={submit} className="space-y-3">
        <input name="name" placeholder="Name" required className="border p-2 w-full" />
        <input name="email" type="email" placeholder="Email" required className="border p-2 w-full" />
        <textarea name="message" placeholder="Message" required className="border p-2 w-full" />
        <button className="bg-black text-white px-4 py-2 rounded">Send</button>
      </form>
      {status && <p className="mt-3">{status}</p>}
    </div>
  )
}
