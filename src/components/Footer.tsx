import { profile } from '../data/profile'
export default function Footer() {
  return (
    <footer className="bg-navy px-5 py-8 text-center text-sm text-white/80">
      © {new Date().getFullYear()} {profile.name} · {profile.location}
    </footer>
  )
}
