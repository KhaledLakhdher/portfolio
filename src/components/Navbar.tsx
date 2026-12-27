import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, ArrowDownToLine } from 'lucide-react'
import { useLang } from '../i18n'

const sections = ['top', 'about', 'experience', 'projects', 'ai', 'skills', 'contact'] as const
type Section = (typeof sections)[number]

/** The last section whose top has passed 40% of the viewport (or the last one at the page bottom). */
function useActiveSection() {
  const [active, setActive] = useState<Section>('top')
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom) return setActive(sections[sections.length - 1])
      const line = window.innerHeight * 0.4
      let current: Section = 'top'
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])
  return active
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection()
  const { lang, setLang, t, c } = useLang()
  const label = (s: Section) => (s === 'top' ? t.nav.home : t.nav[s])
  const resume = lang === 'fr' ? c.profile.resumeFr : c.profile.resumeEn

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const langToggle = (
    <button
      type="button"
      onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
      aria-label={t.switchTo}
      title={t.switchTo}
      className="flex h-8 items-center rounded-md border border-line p-0.5 font-mono text-[11px]"
    >
      {(['en', 'fr'] as const).map((l) => (
        <span
          key={l}
          className={`rounded px-2 py-1 uppercase transition ${
            lang === l ? 'bg-white/10 text-fg' : 'text-fg-faint hover:text-fg-soft'
          }`}
        >
          {l}
        </span>
      ))}
    </button>
  )

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-line bg-canvas/75 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-fg">
          <span className="grid h-7 w-7 place-items-center rounded-md border border-line-strong bg-surface-2 font-mono text-[11px]">
            KL
          </span>
          <span className="hidden sm:inline">Khaled Lakhdher</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {sections.map((s) => (
            <a
              key={s}
              href={`#${s}`}
              aria-current={active === s ? 'true' : undefined}
              className={`relative rounded-md px-3 py-1.5 text-[13px] transition ${
                active === s ? 'text-fg' : 'text-fg-muted hover:text-fg'
              }`}
            >
              {active === s && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 -z-10 rounded-md bg-white/[0.06]"
                  transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                />
              )}
              {label(s)}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2.5 lg:flex">
          {langToggle}
          <a href={resume} download className="btn-primary !py-1.5 text-[13px]">
            <ArrowDownToLine size={14} /> {t.resume}
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          {langToggle}
          <button
            aria-label={t.toggleMenu}
            aria-expanded={open}
            className="grid h-9 w-9 place-items-center rounded-md border border-line text-fg"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line lg:hidden">
          <div className="container-x flex flex-col py-3">
            {sections.map((s) => (
              <a
                key={s}
                href={`#${s}`}
                onClick={() => setOpen(false)}
                className={`py-2.5 text-sm ${active === s ? 'text-fg' : 'text-fg-muted'}`}
              >
                {label(s)}
              </a>
            ))}
            <a href={resume} download className="btn-primary mt-3 self-start" onClick={() => setOpen(false)}>
              <ArrowDownToLine size={15} /> {t.resume}
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
