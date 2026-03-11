"use client"
import { useState } from 'react'

export default function Contact(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e)=>{
    e.preventDefault()
    alert('Thanks, your message has been sent (demo).')
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <section id="contact" className="mt-16 mb-12">
      <h2 className="text-2xl font-semibold">Contact</h2>
      <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
        <input className="p-3 rounded border" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="p-3 rounded border" placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
        <textarea className="p-3 rounded border md:col-span-2" placeholder="Message" rows={6} value={message} onChange={e=>setMessage(e.target.value)} />
        <div className="md:col-span-2">
          <button type="submit" className="px-5 py-3 bg-primary text-white rounded hover:bg-blue-600 smooth">Send</button>
        </div>
      </form>
    </section>
  )
}
