import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Briefcase, GraduationCap, Users, Wrench } from 'lucide-react'
import { Section } from './ui'
import { timeline } from '../data/timeline'

const icons = { education: GraduationCap, training: Wrench, experience: Briefcase, activity: Users }

export default function Education() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 70%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })
  return (
    <Section id="education" eyebrow="Education & experience" title="My path so far">
      <div className="relative mx-auto max-w-3xl">
        <div aria-hidden className="absolute left-5 top-0 h-full w-0.5 bg-navy/10" />
        <motion.div aria-hidden style={{ scaleY }} className="absolute left-5 top-0 h-full w-0.5 origin-top bg-navy" />
        <ol ref={ref} className="space-y-8">
          {timeline.map((t) => {
            const Icon = icons[t.kind]
            return (
              <motion.li key={t.id} initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-40px' }} className="relative pl-16">
                <span className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border-2 border-navy bg-lime text-navy"><Icon size={18} /></span>
                <div className="rounded-2xl border border-navy/10 bg-white p-5 shadow-sm transition hover:shadow-lg">
                  <p className="text-xs font-bold uppercase tracking-widest text-navy/60">{t.kind}{t.period ? ` · ${t.period}` : ''}</p>
                  <h3 className="mt-1 font-extrabold text-navy">{t.title}</h3>
                  <p className="text-sm font-semibold">{t.org}</p>
                  {t.description && <p className="mt-2 text-sm leading-relaxed">{t.description}</p>}
                </div>
              </motion.li>
            )
          })}
        </ol>
      </div>
    </Section>
  )
}
