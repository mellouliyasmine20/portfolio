import { motion } from 'framer-motion'
import { Section } from './ui'
import { skillGroups } from '../data/skills'

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Technical skills" title="Tools I work with" className="bg-white">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map(({ title, icon: Icon, skills }, i) => (
          <motion.article key={title} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ delay: (i % 3) * 0.1, duration: 0.5 }}
            whileHover={{ y: -6 }} className="group rounded-3xl border border-navy/10 bg-paper p-6 shadow-sm transition hover:border-navy/30 hover:shadow-xl">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-lime text-navy transition group-hover:rotate-6 group-hover:scale-110"><Icon size={22} /></span>
            <h3 className="mt-4 text-lg font-bold text-navy">{title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {skills.map((s) => <li key={s} className="rounded-full border border-navy/10 bg-white px-3 py-1.5 text-sm font-semibold transition hover:bg-lav">{s}</li>)}
            </ul>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}
