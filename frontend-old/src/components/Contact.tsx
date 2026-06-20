import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiSend, FiCheck, FiAlertCircle } from 'react-icons/fi'
import api from '../lib/api'

interface FormState {
  name: string
  email: string
  message: string
}

type Status = 'idle' | 'loading' | 'success' | 'error'

function validate(form: FormState): Partial<Record<keyof FormState, string>> {
  const errors: Partial<Record<keyof FormState, string>> = {}
  if (!form.name.trim())                        errors.name    = 'Name is required.'
  if (!form.email.trim())                       errors.email   = 'Email is required.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Enter a valid email.'
  if (form.message.trim().length < 10)          errors.message = 'Message must be at least 10 characters.'
  return errors
}

export default function Contact() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const [form,   setForm]   = useState<FormState>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [status, setStatus] = useState<Status>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormState]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const validationErrors = validate(form)
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors)
      return
    }
    setStatus('loading')
    try {
      await api.post('/contact', form)
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section" ref={ref}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start' }}>
          {/* Left side — text */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className={`blur-reveal ${inView ? 'revealed' : ''}`}
          >
            <p className="section-label">Contact</p>
            <h2 className="section-heading">Let's work together</h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 32, fontSize: 16 }}>
              I'm actively looking for internship opportunities in software development, AI/ML, and full-stack web engineering. Whether you have a role in mind, want to collaborate, or just want to say hello — my inbox is always open.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {[
                { label: 'Email',    value: 's.vukkalkar06@gmail.com',            href: 'mailto:s.vukkalkar06@gmail.com' },
                { label: 'GitHub',   value: 'github.com/lord-scv',                href: 'https://github.com/lord-scv' },
                { label: 'LinkedIn', value: 'Sai Chaitanya Vukkalkar',            href: 'https://linkedin.com/in/sai-chaitanya-vukkalkar' },
                { label: 'Phone',    value: '+91 7207163354',                     href: 'tel:+917207163354' },
                { label: 'Location', value: 'Hyderabad, Telangana',               href: '#' },
              ].map(({ label, value, href }) => (
                <div key={label}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-secondary)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>
                    {label}
                  </div>
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: 15, transition: 'color 0.2s' }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--accent)' }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-primary)' }}
                  >
                    {value}
                  </a>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right side — form */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="glass-card animated-gradient-border"
            style={{ padding: '32px', borderRadius: 16 }}
          >
            {status === 'success' ? (
              <div
                style={{
                  background: 'rgba(191,239,90,0.08)',
                  border: '1px solid rgba(191,239,90,0.3)',
                  borderRadius: 16, padding: 40, textAlign: 'center',
                }}
              >
                <div style={{ fontSize: 48, marginBottom: 16, color: 'var(--accent)' }}><FiCheck /></div>
                <h3 style={{ fontSize: 22, fontWeight: 500, marginBottom: 12, color: 'var(--text-primary)' }}>Message sent!</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Thanks for reaching out! I'll get back to you within 24 hours.</p>
                <button onClick={() => setStatus('idle')} className="btn btn-secondary" style={{ marginTop: 24 }}>
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div>
                  <label htmlFor="name" style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-secondary)', marginBottom: 8, letterSpacing: '0.08em' }}>Name</label>
                  <input id="name" name="name" type="text" autoComplete="name" className="input" placeholder="Jane Smith" value={form.name} onChange={handleChange} style={errors.name ? { borderColor: '#f87171' } : {}} />
                  {errors.name && <p style={{ color: '#f87171', fontSize: 12, marginTop: 6 }}>{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-secondary)', marginBottom: 8, letterSpacing: '0.08em' }}>Email</label>
                  <input id="email" name="email" type="email" autoComplete="email" className="input" placeholder="jane@company.com" value={form.email} onChange={handleChange} style={errors.email ? { borderColor: '#f87171' } : {}} />
                  {errors.email && <p style={{ color: '#f87171', fontSize: 12, marginTop: 6 }}>{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="message" style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-secondary)', marginBottom: 8, letterSpacing: '0.08em' }}>Message</label>
                  <textarea id="message" name="message" className="input" placeholder="Tell me about the opportunity or project..." value={form.message} onChange={handleChange} style={errors.message ? { borderColor: '#f87171' } : {}} />
                  {errors.message && <p style={{ color: '#f87171', fontSize: 12, marginTop: 6 }}>{errors.message}</p>}
                </div>

                {status === 'error' && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#f87171', fontSize: 14, background: 'rgba(248,113,113,0.08)', padding: '12px 16px', borderRadius: 10, border: '1px solid rgba(248,113,113,0.2)' }}>
                    <FiAlertCircle /> Something went wrong. Email me directly at s.vukkalkar06@gmail.com
                  </div>
                )}

                <button type="submit" className="btn btn-primary" disabled={status === 'loading'} style={{ alignSelf: 'flex-start', opacity: status === 'loading' ? 0.7 : 1 }}>
                  {status === 'loading' ? 'Sending...' : <><FiSend /> Send Message</>}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact .container > div[style*="grid-template-columns"] {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  )
}
