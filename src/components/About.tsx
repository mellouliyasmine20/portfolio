import { motion } from 'framer-motion'
import { Lightbulb, Rocket, Target } from 'lucide-react'
import { Reveal, Section } from './ui'
import { timeline } from '../data/timeline'

const pillars = [
  { Icon: Lightbulb, title: 'Technical interests', text: 'Machine learning, deep learning, audio processing, classification and data analysis with Power BI.' },
  { Icon: Target, title: 'Problem solving', text: 'I start from the data and the real need: clean the dataset, evaluate with the right metrics, analyse errors, then ship an application.' },
  { Icon: Rocket, title: 'Goal', text: 'Find an internship or a junior position in Data Science / AI where I can keep building intelligent applications.' },
]
const journey = [...timeline].filter((t) => t.journey).reverse()

export default function About() {
  return (
    <Section id="about" eyebrow="About me" title="From business intelligence to AI engineering">
      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal>
          <p className="text-lg leading-relaxed">I’m an AI & Data Science engineering student at EPI Digital (2025 – 2028). I hold a bachelor’s degree in Business Computing, specialised in Business Intelligence, from ISI Mahdia.</p>
          <p className="mt-4 text-lg leading-relaxed">My path started with web development and BI (Laravel, Power BI), then moved to machine learning and deep learning, from fraud detection to an audio model for women’s safety.</p>
          <div className="mt-8 grid gap-4">
            {pillars.map(({ Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.1}>
                <div className="flex gap-4 rounded-2xl border border-navy/10 bg-white p-5 shadow-sm">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-lime text-navy"><Icon size={20} /></span>
                  <div><h3 className="font-bold text-navy">{title}</h3><p className="mt-1 text-sm leading-relaxed">{text}</p></div>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="rounded-3xl border border-navy/10 bg-soft/30 p-6 md:p-8">
            <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-navy">Learning journey</h3>
            <ol className="relative space-y-6 border-l-2 border-navy/20 pl-6">
              {journey.map((j, i) => (
                <motion.li key={j.id} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="relative">
                  <span className="absolute -left-[33px] top-1 h-4 w-4 rounded-full border-2 border-navy bg-lime" />
                  <p className="text-xs font-bold uppercase tracking-wider text-navy/60">{j.period}</p>
                  <p className="font-bold text-navy">{j.title}</p><p className="text-sm">{j.org}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
