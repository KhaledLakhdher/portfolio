import { Cpu, Boxes, MessagesSquare } from 'lucide-react'
import SectionHeader from './ui/SectionHeader'
import Reveal from './ui/Reveal'
import { useLang } from '../i18n'

const icons = [MessagesSquare, Cpu, Boxes]

export default function About() {
  const { t, c } = useLang()
  const focus = t.about.focus.map((f, i) => ({ ...f, icon: icons[i] }))
  return (
    <section id="about" className="section bg-grid">
      <div className="container-x">
        <SectionHeader
          eyebrow={t.about.eyebrow}
          title={t.about.title}
          description={c.profile.summary}
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {focus.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <div className="card h-full p-6 hover:-translate-y-1 hover:border-navy/30 hover:shadow-xl hover:shadow-navy/5">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-navy/5 text-navy">
                  <f.icon size={20} />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-navy">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
