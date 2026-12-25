import { ArrowUpRight, Github, ExternalLink, Lock, PlayCircle } from 'lucide-react'
import SectionHeader from './ui/SectionHeader'
import Reveal from './ui/Reveal'
import ProjectMedia from './ProjectMedia'
import { useLang } from '../i18n'

export default function Projects() {
  const { t, c } = useLang()
  const { projects, moreProjects } = c
  return (
    <section id="projects" className="section bg-grid">
      <div className="container-x">
        <SectionHeader
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
          description={t.projects.description}
        />

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <article className="card group flex h-full flex-col p-6 hover:-translate-y-1.5 hover:border-navy/30 hover:shadow-2xl hover:shadow-navy/10">
                {p.media && <ProjectMedia media={p.media} label={`${p.title} - ${t.projects.demoVideo}`} />}

                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <span className="chip border-accent/20 bg-accent/5 text-accent">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {p.inProgress && <span className="chip">{t.projects.inProgress}</span>}
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="text-muted/50 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-navy"
                  />
                </div>

                <h3 className="mt-4 text-lg font-bold leading-snug text-navy">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.blurb}</p>

                <ul className="mt-4 space-y-1.5">
                  {p.bullets.map((b) => (
                    <li key={b} className="flex gap-2 text-[13px] leading-relaxed text-muted">
                      <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-accent/60" />
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5">
                  {(p.github || p.demo || p.private) && (
                    <div className="mb-3 flex flex-wrap items-center gap-4 text-[13px] font-semibold">
                      {p.github && (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-navy transition hover:text-accent"
                        >
                          <Github size={15} /> GitHub
                        </a>
                      )}
                      {!p.github && p.private && (
                        <span
                          className="inline-flex items-center gap-1.5 text-muted"
                          title={t.projects.privateTitle}
                        >
                          <Lock size={14} /> {t.projects.privateRepo}
                        </span>
                      )}
                      {p.demo && (
                        <a
                          href={p.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-navy transition hover:text-accent"
                        >
                          {p.media?.kind === 'video' ? (
                            <>
                              <PlayCircle size={15} /> {t.projects.watchDemo}
                            </>
                          ) : (
                            <>
                              <ExternalLink size={15} /> {t.projects.liveDemo}
                            </>
                          )}
                        </a>
                      )}
                    </div>
                  )}
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-sm text-muted">
          {t.projects.more}{' '}
          {moreProjects.map((m, i) => (
            <span key={m.title}>
              {i > 0 && ' · '}
              <a href={m.github} target="_blank" rel="noreferrer" className="font-semibold text-navy hover:text-accent">
                {m.title}
              </a>{' '}
              ({m.blurb})
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
