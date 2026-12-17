import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = ['Home', 'About', 'Skills', 'Projects', 'Certifications', 'Education', 'Contact']
const idOf = (l: string) => l.toLowerCase()

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    links.forEach((l) => { const el = document.getElementById(idOf(l)); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-navy/5 bg-paper/80 backdrop-blur-lg">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <a href="#home" className="rounded-full bg-lime px-3 py-1.5 text-sm font-extrabold text-navy">YM</a>
        <ul className="hidden gap-1 lg:flex">
          {links.map((l) => (
            <li key={l}>
              <a href={`#${idOf(l)}`} aria-current={active === idOf(l) ? 'page' : undefined} className="relative block rounded-full px-3.5 py-2 text-sm font-semibold text-ink transition hover:text-navy">
                {active === idOf(l) && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-lime" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                {l}
              </a>
            </li>
          ))}
        </ul>
        <button className="grid h-10 w-10 place-items-center rounded-full bg-white lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t border-navy/5 bg-paper px-5 lg:hidden">
            {links.map((l) => (
              <li key={l}><a href={`#${idOf(l)}`} onClick={() => setOpen(false)} className={`block py-3 font-semibold ${active === idOf(l) ? 'text-navy underline decoration-lime decoration-4 underline-offset-4' : 'text-ink'}`}>{l}</a></li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
