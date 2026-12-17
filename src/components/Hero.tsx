import { motion } from 'framer-motion'
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react'
import portrait from '../assets/images/portrait.webp'
import { profile } from '../data/profile'

const chips = [
  { label: 'Machine Learning', pos: 'left-0 top-10', d: 0 },
  { label: 'Deep Learning', pos: 'right-0 top-1/3', d: 0.8 },
  { label: 'Data Science', pos: 'bottom-10 left-2', d: 1.6 },
]
const socials = [
  { href: profile.github, label: 'GitHub', Icon: Github },
  { href: profile.linkedin.startsWith('http') ? profile.linkedin : `https://${profile.linkedin}`, label: 'LinkedIn', Icon: Linkedin },
  { href: `https://mail.google.com/mail/?view=cm&to=${profile.email}`, label: 'Email', Icon: Mail },
]

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-5 pb-20 pt-32 md:pt-40">
      <motion.div aria-hidden className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-lime blur-3xl" animate={{ y: [0, 30, 0] }} transition={{ duration: 9, repeat: Infinity }} />
      <motion.div aria-hidden className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-lav blur-3xl" animate={{ y: [0, -30, 0] }} transition={{ duration: 11, repeat: Infinity }} />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white px-4 py-2 text-sm font-semibold text-navy">
            <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" /></span>
            {profile.status}
          </span>
          <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-navy md:text-7xl">Hi, I’m <span className="rounded-2xl bg-lime px-2">Yasmine.</span></h1>
          <p className="mt-4 text-xl font-bold text-navy/80 md:text-2xl">{profile.title}</p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">I’m passionate about Artificial Intelligence, Machine Learning and Data Science, and about building intelligent applications that solve real problems.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <motion.a whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} href="#projects" className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3.5 font-bold text-white shadow-lg">Explore My Projects <ArrowRight size={18} /></motion.a>
            <motion.a whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} href={profile.cv} download className="inline-flex items-center gap-2 rounded-full border-2 border-navy bg-lime px-6 py-3 font-bold text-navy"><Download size={18} /> Download CV</motion.a>
          </div>
          <div className="mt-8 flex gap-3">
            {socials.map(({ href, label, Icon }) => (
              <motion.a key={label} whileHover={{ y: -4, rotate: -6 }} href={href} target={label === 'Email' ? undefined : '_blank'} rel="noreferrer" aria-label={label} className="grid h-12 w-12 place-items-center rounded-full border border-navy/10 bg-white text-navy shadow-sm transition hover:bg-lime"><Icon size={20} /></motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div className="relative mx-auto w-full max-w-md" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <motion.div aria-hidden className="absolute -inset-6 rounded-full border-2 border-dashed border-navy/20" animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: 'linear' }} />
          <svg aria-hidden viewBox="0 0 400 500" className="absolute inset-0 h-full w-full overflow-visible">
            {[[20, 60, 120, 140], [380, 160, 300, 220], [40, 440, 130, 380], [370, 430, 290, 350]].map(([x1, y1, x2, y2], i) => (
              <g key={i}><line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#17253A" strokeOpacity=".25" strokeDasharray="4 6" />
                <motion.circle cx={x1} cy={y1} r="6" fill="#17253A" animate={{ r: [4, 8, 4] }} transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }} /></g>
            ))}
          </svg>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-navy/10 bg-lime shadow-2xl">
            <img src={portrait} alt="Portrait of Yasmine Mellouli" className="h-full w-full object-cover mix-blend-multiply" fetchPriority="high" />
          </div>
          {chips.map((c) => (
            <motion.span key={c.label} className={`absolute ${c.pos} rounded-full border border-navy/10 bg-white px-4 py-2 text-sm font-bold text-navy shadow-lg`} animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, delay: c.d }}>{c.label}</motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
