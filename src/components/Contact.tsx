import { useState } from 'react'
import { Mail, Linkedin, Phone, ArrowDownToLine, ArrowUpRight, Copy, Check, MapPin } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import Reveal from './ui/Reveal'
import { useLang } from '../i18n'

export default function Contact() {
  const { lang, t, c } = useLang()
  const profile = c.profile
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="section border-t border-line">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.6rem] border border-line-strong bg-surface px-6 py-16 text-center shadow-lift sm:px-12 sm:py-24">
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid-fade opacity-70" />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-48 left-1/2 h-[380px] w-[760px] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
              style={{ background: 'radial-gradient(closest-side, rgba(107,140,255,0.25), rgba(164,139,255,0.1) 60%, transparent)' }}
            />

            <div className="relative">
              <span className="eyebrow">
                <span className="text-accent">07</span>
                <span className="h-px w-6 bg-line-strong" />
                {t.contact.eyebrow}
              </span>
              <h2 className="mx-auto mt-5 max-w-2xl text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-fg sm:text-5xl">
                {t.contact.title}
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-fg-muted sm:text-base">{t.contact.body}</p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <a href={`mailto:${profile.email}`} className="btn-primary">
                  <Mail size={15} /> {profile.email}
                </a>
                <button type="button" onClick={copyEmail} className="btn-secondary" aria-live="polite">
                  {copied ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
                  {copied ? t.contact.copied : t.contact.copy}
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-secondary">
                  <Linkedin size={15} /> LinkedIn <ArrowUpRight size={13} className="text-fg-muted" />
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="btn-secondary">
                  <SiGithub size={14} /> {t.contact.github} <ArrowUpRight size={13} className="text-fg-muted" />
                </a>
                <a href={lang === 'fr' ? profile.resumeFr : profile.resumeEn} download className="btn-secondary">
                  <ArrowDownToLine size={15} /> {t.resume}
                </a>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[12px] text-fg-muted">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={13} /> {profile.location}
                </span>
                <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-1.5 hover:text-fg">
                  <Phone size={13} /> {profile.phone}
                </a>
                <a href={profile.resumeEn} download className="inline-flex items-center gap-1.5 hover:text-fg">
                  <ArrowDownToLine size={13} /> {t.contact.resumeEn}
                </a>
                <a href={profile.resumeFr} download className="inline-flex items-center gap-1.5 hover:text-fg">
                  <ArrowDownToLine size={13} /> {t.contact.resumeFr}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
