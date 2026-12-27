import SectionHeader from './ui/SectionHeader'
import Reveal from './ui/Reveal'
import { useLang } from '../i18n'
import type { Experience as Exp } from '../data/content'

/** Consecutive roles at the same company are shown together, to make the progression visible. */
function groupByCompany(list: Exp[]) {
  const groups: { company: string; location: string; roles: Exp[] }[] = []
  for (const e of list) {
    const last = groups[groups.length - 1]
    if (last && last.company === e.company) last.roles.push(e)
    else groups.push({ company: e.company, location: e.location, roles: [e] })
  }
  return groups
}

function monogram(company: string) {
  const name = company.split(' - ')[0]
  return name.length <= 4 ? name : name.slice(0, 2).toUpperCase()
}

export default function Experience() {
  const { t, c } = useLang()
  const groups = groupByCompany(c.experiences)

  return (
    <section id="experience" className="section border-t border-line">
      <div className="container-x">
        <SectionHeader
          index="02"
          eyebrow={t.experience.eyebrow}
          title={t.experience.title}
          description={t.experience.description}
        />

        <div className="mt-14 space-y-6">
          {groups.map((g, gi) => (
            <Reveal key={g.company} delay={gi * 0.05}>
              <article className="grid grid-cols-1 gap-6 rounded-xl2 border border-line bg-surface p-6 shadow-soft sm:p-8 lg:grid-cols-[15rem_1fr] lg:gap-10">
                {/* Company identity */}
                <header className="flex items-start gap-4 lg:flex-col">
                  <span className="grid h-11 w-11 flex-none place-items-center rounded-lg border border-line-strong bg-surface-3 font-mono text-[12px] font-medium text-fg">
                    {monogram(g.company)}
                  </span>
                  <div>
                    <h3 className="text-[15px] font-semibold leading-snug text-fg">{g.company}</h3>
                    <p className="mt-1 text-[13px] text-fg-muted">{g.location}</p>
                    {g.roles.length > 1 && (
                      <p className="mt-3 font-mono text-[11px] text-fg-faint">
                        {g.roles.length} {t.experience.roles}
                      </p>
                    )}
                  </div>
                </header>

                {/* Roles timeline */}
                <ol className="relative space-y-9 border-l border-line pl-7">
                  {g.roles.map((r, ri) => (
                    <li key={r.role} className="relative">
                      <span
                        aria-hidden
                        className={`absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-surface ${
                          ri === 0 ? 'bg-accent shadow-[0_0_0_4px_rgba(107,140,255,0.15)]' : 'bg-fg-faint'
                        }`}
                      />
                      <p className="font-mono text-[11.5px] text-fg-muted">{r.period}</p>
                      <h4 className="mt-1.5 text-[17px] font-semibold tracking-tight text-fg">{r.role}</h4>
                      <ul className="mt-3 space-y-2">
                        {r.bullets.map((b) => (
                          <li key={b} className="flex gap-3 text-[14px] leading-relaxed text-fg-soft">
                            <span className="mt-[9px] h-1 w-1 flex-none rounded-full bg-fg-faint" />
                            {b}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {r.tags.map((tag) => (
                          <span key={tag} className="tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </li>
                  ))}
                </ol>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
