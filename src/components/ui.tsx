import { useEffect, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'

export function Section({ id, eyebrow, title, children, className = '' }: { id: string; eyebrow: string; title: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`scroll-mt-16 px-5 py-20 md:py-28 ${className}`} aria-labelledby={`${id}-title`}>
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 max-w-2xl">
          <span className="inline-block rounded-full border border-navy/10 bg-lime px-3 py-1 text-xs font-bold uppercase tracking-widest text-navy">{eyebrow}</span>
          <h2 id={`${id}-title`} className="mt-4 text-3xl font-extrabold tracking-tight text-navy md:text-5xl">{title}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  )
}

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.55, delay, ease: 'easeOut' }}>
      {children}
    </motion.div>
  )
}

export function Overlay({ open, onClose, label, children }: { open: boolean; onClose: () => void; label: string; children: ReactNode }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open, onClose])
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[60] flex items-center justify-center bg-navy/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div role="dialog" aria-modal="true" aria-label={label}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-navy/10 bg-white shadow-2xl"
            initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.97 }}
            onClick={(e) => e.stopPropagation()}>
            <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-lime text-navy transition hover:scale-110">
              <X size={18} />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function FilterPills<T extends string>({ items, value, onChange }: { items: T[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="mb-8 flex flex-wrap gap-2" role="tablist">
      {items.map((it) => (
        <button key={it} role="tab" aria-selected={value === it} onClick={() => onChange(it)}
          className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${value === it ? 'border-navy bg-lime text-navy shadow-sm' : 'border-navy/10 bg-white text-ink hover:border-navy/40'}`}>
          {it}
        </button>
      ))}
    </div>
  )
}
