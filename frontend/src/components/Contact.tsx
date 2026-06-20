'use client'

import React, { useState, useRef } from 'react'
import { Send, Check, AlertCircle, Mail, Phone, MapPin } from 'lucide-react'

interface FormState {
  name: string
  email: string
  message: string
}

type Status = 'idle' | 'loading' | 'success' | 'error'

function SpotlightCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [style, setStyle] = useState<React.CSSProperties>({})

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setStyle({
      '--mouse-x': `${x}px`,
      '--mouse-y': `${y}px`,
    } as React.CSSProperties)
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden group ${className}`}
      style={style}
    >
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100"
        style={{
          background: `radial-gradient(280px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(16, 185, 129, 0.08), transparent 80%)`,
        }}
      />
      {children}
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [status, setStatus] = useState<Status>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Simple Validation
    const validationErrors: Partial<Record<keyof FormState, string>> = {}
    if (!form.name.trim()) validationErrors.name = 'Name is required.'
    if (!form.email.trim()) {
      validationErrors.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      validationErrors.email = 'Please enter a valid email address.'
    }
    if (form.message.trim().length < 10) {
      validationErrors.message = 'Message must be at least 10 characters.'
    }

    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors)
      return
    }

    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', message: '' })
      } else {
        throw new Error('API request failed')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section bg-black text-[#f0fdf4] overflow-hidden border-b border-emerald-500/5">
      
      {/* Concentric waves (Radar Signal) background */}
      <div className="absolute inset-x-0 bottom-0 top-1/3 flex items-center justify-center pointer-events-none opacity-20 z-0">
        <div className="w-[800px] h-[800px] rounded-full border border-emerald-500/5 animate-[ping_8s_linear_infinite] absolute" />
        <div className="w-[600px] h-[600px] rounded-full border border-emerald-500/10 animate-[ping_6s_linear_infinite] absolute" />
        <div className="w-[400px] h-[400px] rounded-full border border-emerald-500/15 animate-[ping_4s_linear_infinite] absolute" />
      </div>

      <div className="container relative z-10">
        
        {/* Title */}
        <div className="mb-16 md:mb-24">
          <p className="section-label">Connect</p>
          <h2 className="section-heading">Let&apos;s work together</h2>
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start max-w-6xl mx-auto">
          
          {/* Left - Contact info and social cards */}
          <div className="space-y-6">
            <p className="font-sans text-xs md:text-sm text-neutral-400 leading-relaxed max-w-lg mb-8">
              I am actively looking for internship opportunities in computer science, machine learning, and full-stack web development. Whether you have a role in mind, want to collaborate, or just want to connect, feel free to reach out.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Card: Email */}
              <SpotlightCard className="p-6 border border-emerald-500/5 bg-neutral-950/40 rounded-2xl flex flex-col justify-between min-h-[140px] hover:border-emerald-500/20 transition-all duration-300">
                <Mail className="w-5 h-5 text-emerald-400 mb-4" />
                <div>
                  <div className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest mb-1">Email</div>
                  <a 
                    href="mailto:s.vukkalkar06@gmail.com" 
                    className="font-mono text-[11px] md:text-xs text-neutral-300 hover:text-emerald-400 transition-colors cursor-none"
                    data-cursor-color="rgba(16, 185, 129, 0.15)"
                  >
                    s.vukkalkar06@gmail.com
                  </a>
                </div>
              </SpotlightCard>

              {/* Card: GitHub */}
              <SpotlightCard className="p-6 border border-emerald-500/5 bg-neutral-950/40 rounded-2xl flex flex-col justify-between min-h-[140px] hover:border-emerald-500/20 transition-all duration-300">
                <svg className="w-5 h-5 text-emerald-400 mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
                <div>
                  <div className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest mb-1">GitHub</div>
                  <a 
                    href="https://github.com/lord-scv" 
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-[11px] md:text-xs text-neutral-300 hover:text-emerald-400 transition-colors cursor-none"
                    data-cursor-color="rgba(16, 185, 129, 0.15)"
                  >
                    github.com/lord-scv
                  </a>
                </div>
              </SpotlightCard>

              {/* Card: LinkedIn */}
              <SpotlightCard className="p-6 border border-emerald-500/5 bg-neutral-950/40 rounded-2xl flex flex-col justify-between min-h-[140px] hover:border-emerald-500/20 transition-all duration-300">
                <svg className="w-5 h-5 text-emerald-400 mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                <div>
                  <div className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest mb-1">LinkedIn</div>
                  <a 
                    href="https://linkedin.com/in/sai-chaitanya-vukkalkar" 
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-[11px] md:text-xs text-neutral-300 hover:text-emerald-400 transition-colors cursor-none"
                    data-cursor-color="rgba(16, 185, 129, 0.15)"
                  >
                    in/sai-chaitanya-vukkalkar
                  </a>
                </div>
              </SpotlightCard>

              {/* Card: Phone & Loc */}
              <SpotlightCard className="p-6 border border-emerald-500/5 bg-neutral-950/40 rounded-2xl flex flex-col justify-between min-h-[140px] hover:border-emerald-500/20 transition-all duration-300">
                <div className="flex justify-between items-center mb-4">
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <MapPin className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <div className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest mb-1">Contact &amp; Location</div>
                  <div className="font-mono text-[10px] text-neutral-300 space-y-0.5">
                    <div>+91 7207163354</div>
                    <div className="text-emerald-500/80">Hyderabad, IN</div>
                  </div>
                </div>
              </SpotlightCard>

            </div>
          </div>

          {/* Right - Contact form inside spotlight wrapper */}
          <SpotlightCard className="p-8 border border-emerald-500/10 bg-neutral-950/50 backdrop-blur-xl rounded-2xl shadow-2xl hover:border-emerald-500/20 transition-all">
            {status === 'success' ? (
              <div className="py-12 text-center flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/35 flex items-center justify-center mb-6 text-emerald-400">
                  <Check size={24} />
                </div>
                <h3 className="font-display text-xl font-bold mb-2">Message Sent!</h3>
                <p className="font-sans text-xs text-neutral-400 max-w-sm leading-relaxed mb-8">
                  Thank you for reaching out. I&apos;ll review your message and respond within 24 hours.
                </p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-black font-mono text-xs tracking-wider rounded-lg font-bold transition-all cursor-none"
                  data-cursor-color="rgba(16, 185, 129, 0.25)"
                >
                  SEND ANOTHER MESSAGE
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                
                {/* Field: Name */}
                <div>
                  <label htmlFor="name" className="block font-mono text-[10px] uppercase tracking-wider text-neutral-500 mb-2">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Jane Smith"
                    value={form.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-xl bg-black/50 text-white font-mono text-xs focus:outline-none focus:border-emerald-500 transition-colors cursor-none ${
                      errors.name ? 'border-red-500/50' : 'border-emerald-500/10'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-red-400 font-mono text-[10px] mt-1.5">{errors.name}</p>
                  )}
                </div>

                {/* Field: Email */}
                <div>
                  <label htmlFor="email" className="block font-mono text-[10px] uppercase tracking-wider text-neutral-500 mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="jane@company.com"
                    value={form.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-xl bg-black/50 text-white font-mono text-xs focus:outline-none focus:border-emerald-500 transition-colors cursor-none ${
                      errors.email ? 'border-red-500/50' : 'border-emerald-500/10'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-red-400 font-mono text-[10px] mt-1.5">{errors.email}</p>
                  )}
                </div>

                {/* Field: Message */}
                <div>
                  <label htmlFor="message" className="block font-mono text-[10px] uppercase tracking-wider text-neutral-500 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    placeholder="Tell me about the opportunity or project..."
                    value={form.message}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-xl bg-black/50 text-white font-mono text-xs focus:outline-none focus:border-emerald-500 transition-colors cursor-none ${
                      errors.message ? 'border-red-500/50' : 'border-emerald-500/10'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-red-400 font-mono text-[10px] mt-1.5">{errors.message}</p>
                  )}
                </div>

                {/* Submit Error */}
                {status === 'error' && (
                  <div className="flex items-center gap-2 text-red-400 font-mono text-[10px] bg-red-950/20 border border-red-500/20 p-3 rounded-lg">
                    <AlertCircle size={14} className="flex-shrink-0" />
                    <span>Error connecting. Email s.vukkalkar06@gmail.com directly.</span>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-black font-mono text-xs tracking-[0.15em] font-bold rounded-xl transition-all inline-flex items-center gap-2 cursor-none"
                  data-cursor-color="rgba(16, 185, 129, 0.25)"
                >
                  <Send size={12} />
                  <span>{status === 'loading' ? 'SENDING...' : 'SEND MESSAGE'}</span>
                </button>

              </form>
            )}
          </SpotlightCard>

        </div>

      </div>
    </section>
  )
}
