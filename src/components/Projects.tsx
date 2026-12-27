import { ArrowUpRight, Lock, PlayCircle } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import SectionHeader from './ui/SectionHeader'
import Reveal from './ui/Reveal'
import ProjectMedia from './ProjectMedia'
import { useLang } from '../i18n'
import type { Project } from '../data/content'

// One identity colour per project, used for its glow, index and accents.
const hues: [string, string][] = [
  ['Hotel Mind', '#6b8cff'],
  ['DecisionFlow', '#5ad1e6'],
  ['Nexus', '#a48bff'],
  ['CodeReview', '#f0b45b'],
  ['Steam', '#5fd39a'],
  ['Text-to-SQL', '#ef7f9a'],
  ['Voice', '#c48bff'],
]
const hueOf = (p: Project) => hues.find(([k]) => p.title.includes(k))?.[1] ?? '#6b8cff'
const shortName = (p: Project) => p.title.split(' - ')[0]

function Links({ p }: { p: Project }) {
  const { t } = useLang()
  if (!p.github && !p.demo && !p.private) return null
  return (
    <div className="flex flex-wrap items-center gap-2">
      {p.github && (
        <a href={p.github} target="_blank" rel="noreferrer" className="btn-secondary !px-3 !py-1.5 text-[13px]">
          <SiGithub size={13} /> {t.projects.code}
        </a>
      )}
      {!p.github && p.private && (
        <span title={t.projects.privateTitle} className="inline-flex items-center gap-1.5 px-1 text-[13px] text-fg-muted">
          <Lock size={13} /> {t.projects.privateRepo}
        </span>
      )}
      {p.demo && (
        <a href={p.demo} target="_blank" rel="noreferrer" className="btn-secondary !px-3 !py-1.5 text-[13px]">
          <PlayCircle size={14} /> {p.media?.kind === 'video' ? t.projects.watchDemo : t.projects.liveDemo}
        </a>
      )}
    </div>
  )
}

function CaseStudy({ p, index, flip }: { p: Project; index: number; flip: boolean }) {
  const { t } = useLang()
  const hue = hueOf(p)
  return (
    <Reveal>
      <article className="group grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div className={flip ? 'lg:order-2' : ''}>
          <ProjectMedia media={p.media} name={shortName(p)} hue={hue} label={`${p.title} - ${t.projects.demoVideo}`} />
        </div>

        <div>
          <div className="flex items-center gap-3 font-mono text-[11px]">
            <span style={{ color: hue }}>{String(index).padStart(2, '0')}</span>
            <span className="h-px w-8 bg-line-strong" />
            {p.inProgress && <span className="text-fg-muted">{t.projects.inProgress}</span>}
          </div>
          <h3 className="mt-3 text-[1.45rem] font-semibold leading-tight tracking-[-0.02em] text-fg">{shortName(p)}</h3>
          <p className="mt-1 text-[13px] text-fg-muted">{p.title.split(' - ')[1]}</p>
          <p className="mt-4 text-[15px] leading-relaxed text-fg-soft">{p.blurb}</p>

          <div className="mt-6 rounded-lg border border-line bg-white/[0.02] p-4">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-fg-faint">{t.projects.problem}</p>
            <p className="mt-1.5 text-[14px] leading-relaxed text-fg-soft">{p.problem}</p>
          </div>

          <details className="group/d mt-4">
            <summary className="flex cursor-pointer list-none items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted transition hover:text-fg [&::-webkit-details-marker]:hidden">
              <span className="grid h-4 w-4 place-items-center rounded border border-line-strong text-[10px] transition group-open/d:rotate-45">+</span>
              {t.projects.approach}
            </summary>
            <ul className="mt-3 space-y-2.5">
              {p.bullets.map((b) => (
                <li key={b} className="flex gap-3 text-[13.5px] leading-relaxed text-fg-muted">
                  <span className="mt-[9px] h-1 w-1 flex-none rounded-full" style={{ background: hue }} />
                  {b}
                </li>
              ))}
            </ul>
          </details>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {p.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-6">
            <Links p={p} />
          </div>
        </div>
      </article>
    </Reveal>
  )
}

function Flagship({ p }: { p: Project }) {
  const { t } = useLang()
  const hue = hueOf(p)
  return (
    <Reveal>
      <article className="group relative overflow-hidden rounded-[1.4rem] border border-line-strong bg-surface p-5 shadow-lift sm:p-8 lg:p-10">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full opacity-50 blur-3xl"
          style={{ background: `radial-gradient(closest-side, ${hue}40, transparent)` }}
        />
        <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] text-accent-soft">
              ★ {t.projects.flagship}
            </span>
            <h3 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-fg sm:text-[2.3rem]">{shortName(p)}</h3>
            <p className="mt-1.5 text-[14px] text-fg-muted">{p.title.split(' - ')[1]}</p>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-fg-soft">{p.blurb}</p>

            <div className="mt-8">
              <ProjectMedia media={p.media} name={shortName(p)} hue={hue} label={`${p.title} - ${t.projects.demoVideo}`} />
            </div>
          </div>

          <div className="flex flex-col">
            <dl className="grid grid-cols-3 divide-x divide-line overflow-hidden rounded-lg border border-line">
              {t.projects.hotelFacts.map((f) => (
                <div key={f.k} className="px-3 py-4 text-center">
                  <dd className="text-xl font-semibold tracking-tight text-fg">{f.v}</dd>
                  <dt className="mt-0.5 text-[11.5px] leading-tight text-fg-muted">{f.k}</dt>
                </div>
              ))}
            </dl>

            <div className="mt-6">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-fg-faint">{t.projects.problem}</p>
              <p className="mt-2 text-[14.5px] leading-relaxed text-fg-soft">{p.problem}</p>
            </div>

            <div className="mt-6">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-fg-faint">{t.projects.approach}</p>
              <ul className="mt-3 space-y-3">
                {p.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-[14px] leading-relaxed text-fg-muted">
                    <span className="mt-[9px] h-1 w-1 flex-none rounded-full" style={{ background: hue }} />
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-fg-faint">{t.projects.stack}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-auto pt-7">
              <Links p={p} />
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export default function Projects() {
  const { t, c } = useLang()
  const [flagship, ...rest] = c.projects

  return (
    <section id="projects" className="section border-t border-line">
      <div className="container-x">
        <SectionHeader index="03" eyebrow={t.projects.eyebrow} title={t.projects.title} description={t.projects.description} />

        <div className="mt-14">
          <Flagship p={flagship} />
        </div>

        <div className="mt-24 space-y-24 sm:space-y-28">
          {rest.map((p, i) => (
            <CaseStudy key={p.title} p={p} index={i + 2} flip={i % 2 === 1} />
          ))}
        </div>

        <Reveal className="mt-24">
          <div className="flex flex-col gap-4 rounded-xl2 border border-line bg-surface/60 p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-faint">{t.projects.more}</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-8">
              {c.moreProjects.map((m) => (
                <a key={m.title} href={m.github} target="_blank" rel="noreferrer" className="group text-[14px]">
                  <span className="inline-flex items-center gap-1 font-medium text-fg transition group-hover:text-accent-soft">
                    {m.title} <ArrowUpRight size={13} />
                  </span>
                  <span className="block text-[13px] text-fg-muted">{m.blurb}</span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
