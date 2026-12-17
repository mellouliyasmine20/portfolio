import { useState, type ChangeEvent, type FormEvent } from 'react'
import { AlertCircle, CheckCircle2, Github, Linkedin, Mail, Send } from 'lucide-react'
import { Reveal, Section } from './ui'
import { profile } from '../data/profile'

type Values = { name: string; email: string; subject: string; message: string }
type Status = { kind: 'idle' } | { kind: 'success' | 'error'; text: string }
const empty: Values = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [v, setV] = useState<Values>(empty)
  const [errors, setErrors] = useState<Partial<Values>>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [busy, setBusy] = useState(false)

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setV({ ...v, [e.target.name]: e.target.value })
  const validate = () => {
    const e: Partial<Values> = {}
    if (v.name.trim().length < 2) e.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Please enter a valid email.'
    if (v.subject.trim().length < 3) e.subject = 'Please enter a subject.'
    if (v.message.trim().length < 10) e.message = 'Your message should be at least 10 characters.'
    setErrors(e)
    return Object.keys(e).length === 0
  }
  const submit = async (ev: FormEvent) => {
    ev.preventDefault()
    if (!validate()) return setStatus({ kind: 'error', text: 'Please fix the highlighted fields.' })
    if (!profile.formEndpoint) {
      // No backend configured: open the visitor's email client. Nothing is sent from here.
      const body = encodeURIComponent(`${v.message}\n\n— ${v.name} (${v.email})`)
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(v.subject)}&body=${body}`
      return setStatus({ kind: 'success', text: 'Your email app should open with the message prepared. It is not sent until you send it from there.' })
    }
    setBusy(true)
    try {
      const r = await fetch(profile.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(v) })
      if (!r.ok) throw new Error()
      setStatus({ kind: 'success', text: 'Message sent. Thank you!' }); setV(empty)
    } catch { setStatus({ kind: 'error', text: `Sending failed. Please email me directly at ${profile.email}.` }) }
    finally { setBusy(false) }
  }
  const field = (name: keyof Values, label: string, type = 'text') => (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-bold text-navy">{label}</label>
      {name === 'message'
        ? <textarea id={name} name={name} rows={5} value={v[name]} onChange={onChange} aria-invalid={!!errors[name]} className="w-full rounded-xl border border-navy/15 bg-white px-4 py-3 outline-none transition focus:border-navy focus:ring-4 focus:ring-lime" />
        : <input id={name} name={name} type={type} value={v[name]} onChange={onChange} aria-invalid={!!errors[name]} className="w-full rounded-xl border border-navy/15 bg-white px-4 py-3 outline-none transition focus:border-navy focus:ring-4 focus:ring-lime" />}
      {errors[name] && <p role="alert" className="mt-1 text-sm font-semibold text-red-600">{errors[name]}</p>}
    </div>
  )
  const links = [
    { Icon: Mail, label: profile.email, href: `https://mail.google.com/mail/?view=cm&to=${profile.email}` },
    { Icon: Linkedin, label: 'LinkedIn', href: `https://${profile.linkedin.replace(/^https?:\/\//, '')}` },
    { Icon: Github, label: 'GitHub · mellouliyasmine20', href: profile.github },
  ]
  return (
    <Section id="contact" eyebrow="Contact" title="Let’s talk" className="bg-white">
      <div className="grid gap-10 lg:grid-cols-5">
        <Reveal className="space-y-4 lg:col-span-2">
          <p className="text-lg">I’m looking for an internship or a junior position in Data Science / AI. Feel free to reach out.</p>
          {links.map(({ Icon, label, href }) => (
            <a key={label} href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-navy/10 bg-paper p-4 font-semibold text-navy transition hover:-translate-y-1 hover:bg-lime">
              <Icon size={20} /> <span className="break-all">{label}</span>
            </a>
          ))}
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-3">
          <form onSubmit={submit} noValidate className="space-y-4 rounded-3xl border border-navy/10 bg-paper p-6 shadow-sm md:p-8">
            <div className="grid gap-4 sm:grid-cols-2">{field('name', 'Name')}{field('email', 'Email', 'email')}</div>
            {field('subject', 'Subject')}{field('message', 'Message')}
            <button disabled={busy} className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3.5 font-bold text-white transition hover:scale-105 disabled:opacity-60"><Send size={18} /> {busy ? 'Sending…' : 'Send message'}</button>
            {status.kind !== 'idle' && (
              <p role="status" className={`flex items-start gap-2 rounded-xl p-3 text-sm font-semibold ${status.kind === 'success' ? 'bg-lime text-navy' : 'bg-red-50 text-red-700'}`}>
                {status.kind === 'success' ? <CheckCircle2 size={18} className="shrink-0" /> : <AlertCircle size={18} className="shrink-0" />}{status.text}
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
