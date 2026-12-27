import { MessagesSquare, Cpu, Boxes } from 'lucide-react'
import SectionHeader from './ui/SectionHeader'
import Reveal from './ui/Reveal'
import { useLang } from '../i18n'

const icons = [MessagesSquare, Cpu, Boxes]

export default function About() {
  const { t, c } = useLang()
  const [a, b, d] = t.about.statement

  return (
    <section id="about" className="section border-t border-line">
      <div className="container-x">
        <SectionHeader index="01" eyebrow={t.about.eyebrow} title={t.about.title} />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          {/* Editorial statement */}
          <Reveal>
            <p className="text-[1.6rem] font-medium leading-[1.25] tracking-[-0.02em] text-fg sm:text-[2rem]">
              {a} <span className="text-fg-muted">{b}</span> {d}
            </p>
            <p className="mt-7 max-w-xl text-[15px] leading-[1.75] text-fg-soft">{c.profile.summary}</p>

            <dl className="mt-9 divide-y divide-line border-y border-line">
              {t.about.facts.map((f) => (
                <div key={f.k} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3.5 text-[14px]">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-faint">{f.k}</dt>
                  <dd className="text-fg-soft">{f.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Focus areas as a numbered list, not cards */}
          <ol className="space-y-px self-start overflow-hidden rounded-xl2 border border-line bg-line">
            {t.about.focus.map((f, i) => {
              const Icon = icons[i]
              return (
                <Reveal key={f.title} delay={i * 0.06}>
                  <li className="group flex gap-5 bg-surface p-6 transition hover:bg-surface-2">
                    <span className="font-mono text-[11px] text-fg-faint">0{i + 1}</span>
                    <div>
                      <div className="flex items-center gap-2.5">
                        <Icon size={16} className="text-accent-soft" />
                        <h3 className="text-[15px] font-semibold text-fg">{f.title}</h3>
                      </div>
                      <p className="mt-2 text-[14px] leading-relaxed text-fg-muted">{f.body}</p>
                    </div>
                  </li>
                </Reveal>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
