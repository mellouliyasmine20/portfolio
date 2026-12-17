import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { FilterPills, Overlay, Section } from './ui'
import { projects } from '../data/projects'
import type { Project, ProjectCategory } from '../types'

type Filter = 'All' | ProjectCategory
const filters: Filter[] = ['All', 'Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'Data Science', 'Computer Vision']

function Details({ p }: { p: Project }) {
  const blocks: [string, string | string[] | undefined][] = [['Problem', p.problem], ['Objectives', p.objectives], ['Methodology', p.methodology], ['Implementation', p.implementation], ['Results', p.results]]
  return (
    <div>
      <div className={`flex h-40 items-center justify-center bg-gradient-to-br ${p.gradient}`}><p.icon size={64} className="text-navy" /></div>
      <div className="p-6 md:p-8">
        <p className="text-xs font-bold uppercase tracking-widest text-navy/60">{p.categories.join(' · ')}{p.status ? ` · ${p.status}` : ''}</p>
        <h3 className="mt-2 text-2xl font-extrabold text-navy md:text-3xl">{p.title}</h3>
        <p className="mt-3">{p.summary}</p>
        {blocks.filter(([, v]) => v && v.length).map(([label, v]) => (
          <div key={label} className="mt-6">
            <h4 className="font-bold text-navy">{label}</h4>
            {typeof v === 'string' ? <p className="mt-1">{v}</p> : <ul className="mt-2 list-disc space-y-1 pl-5">{v!.map((x) => <li key={x}>{x}</li>)}</ul>}
          </div>
        ))}
        <div className="mt-6"><h4 className="font-bold text-navy">Technologies</h4>
          <ul className="mt-2 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="rounded-full bg-lime px-3 py-1 text-sm font-semibold text-navy">{t}</li>)}</ul></div>
        <div className="mt-8 flex gap-3">
          <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 font-bold text-white"><Github size={18} /> GitHub</a>
          {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-navy px-5 py-3 font-bold text-navy"><ExternalLink size={18} /> Live demo</a>}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>('All')
  const [selected, setSelected] = useState<Project | null>(null)
  const shown = projects.filter((p) => filter === 'All' || p.categories.includes(filter))
  return (
    <Section id="projects" eyebrow="Featured projects" title="Things I’ve built">
      <FilterPills items={filters} value={filter} onChange={setFilter} />
      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.article layout key={p.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} whileHover={{ y: -6 }}
              className="flex flex-col overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-sm transition hover:shadow-xl">
              <div className={`grid h-36 place-items-center bg-gradient-to-br ${p.gradient}`}><p.icon size={48} className="text-navy" /></div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-navy/60">{p.categories[0]}</p>
                <h3 className="mt-2 text-xl font-extrabold text-navy">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed">{p.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">{p.tech.slice(0, 4).map((t) => <li key={t} className="rounded-full bg-paper px-2.5 py-1 text-xs font-semibold">{t}</li>)}</ul>
                <div className="mt-5 flex items-center justify-between">
                  <button onClick={() => setSelected(p)} className="rounded-full bg-lime px-4 py-2 text-sm font-bold text-navy transition hover:scale-105">View Details</button>
                  <div className="flex gap-2">
                    <a href={p.github} target="_blank" rel="noreferrer" aria-label={`${p.title} on GitHub`} className="grid h-9 w-9 place-items-center rounded-full border border-navy/10 hover:bg-lime"><Github size={16} /></a>
                    {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" aria-label={`${p.title} live demo`} className="grid h-9 w-9 place-items-center rounded-full border border-navy/10 hover:bg-lime"><ExternalLink size={16} /></a>}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
      {shown.length === 0 && <p className="rounded-2xl border border-dashed border-navy/20 p-8 text-center">No project in this category yet.</p>}
      <Overlay open={!!selected} onClose={() => setSelected(null)} label={selected?.title ?? 'Project details'}>{selected && <Details p={selected} />}</Overlay>
    </Section>
  )
}
