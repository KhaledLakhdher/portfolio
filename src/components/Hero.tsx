import { motion } from 'framer-motion'
import { ArrowRight, ArrowDownToLine, MapPin } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { Linkedin, Mail } from 'lucide-react'
import { useLang } from '../i18n'

const ease = [0.22, 1, 0.36, 1] as const
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease },
})

export default function Hero() {
  const { lang, t, c } = useLang()
  const { profile, stats } = c
  const resume = lang === 'fr' ? profile.resumeFr : profile.resumeEn
  const [first, last] = profile.name.split(' ')

  return (
    <section id="top" className="relative overflow-hidden">
      {/* Background: faint grid + one restrained colour wash */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid-fade" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
        style={{ background: 'radial-gradient(closest-side, rgba(107,140,255,0.22), rgba(164,139,255,0.10) 55%, transparent)' }}
      />

      <div className="container-x relative grid grid-cols-1 items-center gap-12 pb-16 pt-28 sm:pt-36 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16 lg:pb-24">
        <div>
          <motion.p {...rise(0)} className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] py-1 pl-2.5 pr-3.5 text-[12px] text-fg-soft">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-pulse2 rounded-full bg-emerald-400/60" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {profile.availability}
          </motion.p>

          <motion.h1
            {...rise(0.06)}
            className="mt-7 text-[2.9rem] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-[4.4rem]"
          >
            {first} <span className="text-gradient">{last}</span>
          </motion.h1>

          <motion.p {...rise(0.12)} className="mt-5 flex flex-wrap gap-x-2.5 gap-y-1 font-mono text-[12.5px] text-fg-muted sm:text-[13px]">
            {profile.roles.map((r, i) => (
              <span key={r} className="flex items-center gap-2.5">
                {i > 0 && <span className="text-fg-faint">/</span>}
                {r}
              </span>
            ))}
          </motion.p>

          <motion.p {...rise(0.18)} className="mt-6 max-w-xl text-[16px] leading-relaxed text-fg-soft sm:text-[17px]">
            {profile.tagline}
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary group">
              {t.hero.work}
              <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />
            </a>
            <a href={resume} download className="btn-secondary">
              <ArrowDownToLine size={15} /> {t.hero.resume}
            </a>
          </motion.div>

          <motion.div {...rise(0.3)} className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
            <a href={profile.github} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1.5">
              <SiGithub size={14} /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1.5">
              <Linkedin size={14} /> LinkedIn
            </a>
            <a href={`mailto:${profile.email}`} className="link inline-flex items-center gap-1.5">
              <Mail size={14} /> {t.hero.email}
            </a>
            <span className="inline-flex items-center gap-1.5 text-fg-muted">
              <MapPin size={14} /> {profile.location}
            </span>
          </motion.div>
        </div>

        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:mx-0 lg:justify-self-end"
        >
          <div className="relative rounded-[1.4rem] border border-line bg-surface p-2 shadow-lift">
            <img
              src={profile.avatar}
              alt={`${profile.name} - ${t.avatarAlt}`}
              width={760}
              height={760}
              loading="eager"
              fetchPriority="high"
              className="aspect-square w-full rounded-[1.05rem] object-cover"
            />
            <div className="mt-2 flex items-center justify-between px-2 pb-1 pt-1 font-mono text-[11px] text-fg-muted">
              <span>{t.avatarChip}</span>
              <span className="text-fg-faint">RAG · LLMs · MLOps</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Headline numbers */}
      <div className="container-x relative pb-6">
        <motion.dl
          {...rise(0.36)}
          className="grid grid-cols-2 overflow-hidden rounded-xl2 border border-line bg-surface/60 sm:grid-cols-4"
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`px-5 py-5 sm:px-6 ${i % 2 === 1 ? 'border-l border-line' : ''} ${
                i >= 2 ? 'border-t border-line sm:border-t-0' : ''
              } ${i === 2 ? 'sm:border-l' : ''}`}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-2xl font-semibold tabular-nums tracking-tight text-fg">{s.value}</dd>
              <dd className="mt-1 text-[12.5px] leading-snug text-fg-muted">{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
