import { GraduationCap, Award, Languages as LangIcon } from 'lucide-react'
import { SiNvidia, SiCisco } from 'react-icons/si'
import SectionHeader from './ui/SectionHeader'
import Reveal from './ui/Reveal'
import { useLang } from '../i18n'

const issuerIcon = (issuer: string) => (issuer.includes('NVIDIA') ? SiNvidia : issuer.includes('Cisco') ? SiCisco : Award)

export default function Background() {
  const { t, c } = useLang()
  const { education, certifications, languages } = c

  return (
    <section id="background" className="section border-t border-line">
      <div className="container-x">
        <SectionHeader index="06" eyebrow={t.background.eyebrow} title={t.background.title} />

        <div className="mt-12 grid grid-cols-1 gap-3 lg:grid-cols-[1fr_1.25fr]">
          <div className="grid grid-cols-1 gap-3">
            {/* Education */}
            <Reveal>
              <div className="rounded-xl2 border border-line bg-surface p-6">
                <h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-faint">
                  <GraduationCap size={14} /> {t.background.education}
                </h3>
                <ol className="mt-5 space-y-5 border-l border-line pl-5">
                  {education.map((e, i) => (
                    <li key={e.degree} className="relative">
                      <span className={`absolute -left-[25px] top-1.5 h-2 w-2 rounded-full ${i === 0 ? 'bg-accent' : 'bg-fg-faint'}`} />
                      <p className="font-mono text-[11px] text-fg-muted">{e.period}</p>
                      <h4 className="mt-1 text-[15px] font-semibold text-fg">{e.degree}</h4>
                      <p className="mt-0.5 text-[13px] text-fg-muted">
                        {e.school} · {e.location}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            {/* Languages */}
            <Reveal delay={0.05}>
              <div className="rounded-xl2 border border-line bg-surface p-6">
                <h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-faint">
                  <LangIcon size={14} /> {t.background.languages}
                </h3>
                <ul className="mt-4 divide-y divide-line">
                  {languages.map((l) => (
                    <li key={l.language} className="flex items-center justify-between py-2.5 text-[14px]">
                      <span className="text-fg">{l.language}</span>
                      <span className="font-mono text-[12px] text-fg-muted">{l.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Certifications */}
          <Reveal delay={0.08}>
            <div className="h-full rounded-xl2 border border-line bg-surface p-6">
              <h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-faint">
                <Award size={14} /> {t.background.certifications}
              </h3>
              <ul className="mt-4 divide-y divide-line">
                {certifications.map((cert) => {
                  const Icon = issuerIcon(cert.issuer)
                  return (
                    <li key={cert.name} className="flex items-center gap-4 py-3.5">
                      <span className="grid h-9 w-9 flex-none place-items-center rounded-lg border border-line bg-surface-2 text-fg-soft">
                        <Icon size={16} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[14px] font-medium leading-snug text-fg">{cert.name}</p>
                        <p className="mt-0.5 text-[12.5px] text-fg-muted">{cert.issuer}</p>
                      </div>
                      <span className="flex-none font-mono text-[11.5px] text-fg-faint">{cert.date}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
