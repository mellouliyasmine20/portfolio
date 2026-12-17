import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Award, ExternalLink, ZoomIn } from 'lucide-react'
import { FilterPills, Overlay, Section } from './ui'
import { certificates } from '../data/certificates'
import type { Certificate } from '../types'

export default function Certifications() {
  const cats = useMemo(() => ['All', ...Array.from(new Set(certificates.map((c) => c.category)))], [])
  const [filter, setFilter] = useState('All')
  const [open, setOpen] = useState<Certificate | null>(null)
  const shown = certificates.filter((c) => filter === 'All' || c.category === filter)
  return (
    <Section id="certifications" eyebrow="Certifications" title="Verified learning" className="bg-white">
      <FilterPills items={cats} value={filter} onChange={setFilter} />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((c, i) => (
          <motion.article key={c.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -6 }}
            className="overflow-hidden rounded-3xl border border-navy/10 bg-paper shadow-sm transition hover:shadow-xl">
            <button onClick={() => setOpen(c)} className="group relative block w-full border-b border-navy/10 bg-white" aria-label={`Enlarge certificate ${c.title}`}>
              <img src={c.image} alt={`Certificate: ${c.title}`} loading="lazy" className="aspect-[4/3] w-full object-cover object-top" />
              <span className="absolute inset-0 grid place-items-center bg-navy/0 opacity-0 transition group-hover:bg-navy/40 group-hover:opacity-100"><ZoomIn className="text-white" size={32} /></span>
            </button>
            <div className="p-5">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-navy/60"><Award size={14} /> {c.issuer}{c.date ? ` · ${c.date}` : ''}</p>
              <h3 className="mt-2 font-extrabold text-navy">{c.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">{c.skills.map((s) => <li key={s} className="rounded-full bg-lime px-2.5 py-1 text-xs font-semibold text-navy">{s}</li>)}</ul>
              {c.verifyUrl && <a href={c.verifyUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-navy underline"><ExternalLink size={14} /> Verify</a>}
            </div>
          </motion.article>
        ))}
      </div>
      <Overlay open={!!open} onClose={() => setOpen(null)} label={open?.title ?? 'Certificate'}>
        {open && <div className="p-4 pt-14"><img src={open.image} alt={`Certificate: ${open.title}`} className="w-full rounded-xl border border-navy/10" />
          <p className="mt-3 text-center text-sm font-semibold text-navy">{open.title}{open.credentialId ? ` — ID ${open.credentialId}` : ''}</p></div>}
      </Overlay>
    </Section>
  )
}
