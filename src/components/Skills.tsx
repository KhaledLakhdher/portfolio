import type { IconType } from 'react-icons'
import {
  SiPytorch, SiTensorflow, SiScikitlearn, SiHuggingface, SiMlflow, SiLangchain, SiPython, SiFastapi,
  SiDjango, SiFlask, SiTypescript, SiJavascript, SiReact, SiNextdotjs, SiTailwindcss, SiStreamlit,
  SiPostgresql, SiDuckdb, SiRedis, SiDocker, SiGithubactions, SiGit, SiGithub, SiPostman, SiPandas,
  SiNumpy, SiPolars, SiOpenjdk, SiC, SiAnthropic, SiGooglegemini,
} from 'react-icons/si'
import {
  Brain, Layers, Bot, Network, Scale, Search, Database, Cloud, BarChart3, RefreshCcw, Workflow, Radio,
  Sparkles, Trees, Activity, Cable, Server, LayoutTemplate, DatabaseZap, Wrench, type LucideIcon,
} from 'lucide-react'
import SectionHeader from './ui/SectionHeader'
import Reveal from './ui/Reveal'
import { useLang } from '../i18n'

// Logo per technology (Simple Icons); concepts without a logo get a neutral line icon.
const icons: Record<string, IconType | LucideIcon> = {
  PyTorch: SiPytorch, TensorFlow: SiTensorflow, 'scikit-learn': SiScikitlearn, 'Hugging Face': SiHuggingface,
  Transformers: SiHuggingface, MLflow: SiMlflow, LightGBM: Trees, NLP: Brain, 'Deep Learning': Layers,
  LangChain: SiLangchain, LangGraph: SiLangchain, LangSmith: Activity, RAG: Search, 'AI Agents': Bot,
  'Agents IA': Bot, 'Multi-Agent Systems': Network, 'Systèmes multi-agents': Network, 'LLM-as-a-Judge': Scale,
  'LLM-juge': Scale, 'Claude API': SiAnthropic, Gemini: SiGooglegemini,
  Python: SiPython, FastAPI: SiFastapi, Django: SiDjango, Flask: SiFlask, 'SOAP & REST APIs': Cable,
  'API SOAP & REST': Cable, WebSockets: Radio, Pandas: SiPandas, NumPy: SiNumpy, Polars: SiPolars,
  Java: SiOpenjdk, C: SiC,
  TypeScript: SiTypescript, JavaScript: SiJavascript, React: SiReact, 'Next.js': SiNextdotjs,
  'Tailwind CSS': SiTailwindcss, Streamlit: SiStreamlit,
  SQL: Database, PostgreSQL: SiPostgresql, pgvector: SiPostgresql, DuckDB: SiDuckdb, Redis: SiRedis,
  Docker: SiDocker, AWS: Cloud, 'GitHub Actions': SiGithubactions, Git: SiGit, GitHub: SiGithub,
  Postman: SiPostman, 'Power BI': BarChart3, 'Agile/Scrum': RefreshCcw,
}
const groupIcons = [Brain, Sparkles, Server, LayoutTemplate, DatabaseZap, Wrench]
// Bento layout on large screens: the two AI groups get the wider cells.
const spans = ['lg:col-span-3', 'lg:col-span-3', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-6']

export default function Skills() {
  const { t, c } = useLang()
  return (
    <section id="skills" className="section border-t border-line">
      <div className="container-x">
        <SectionHeader index="05" eyebrow={t.skills.eyebrow} title={t.skills.title} description={t.skills.description} />

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {c.skills.map((g, i) => {
            const GroupIcon = groupIcons[i] ?? Workflow
            return (
              <Reveal key={g.label} delay={i * 0.04} className={`${spans[i] ?? ''} ${i === 5 ? 'sm:col-span-2' : ''}`}>
                <div className="h-full rounded-xl2 border border-line bg-surface p-5 transition hover:border-line-strong sm:p-6">
                  <div className="flex items-center gap-2.5">
                    <GroupIcon size={15} className="text-accent-soft" />
                    <h3 className="text-[14px] font-semibold text-fg">{g.label}</h3>
                    <span className="ml-auto font-mono text-[11px] text-fg-faint">{g.items.length}</span>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {g.items.map((item) => {
                      const Icon = icons[item] ?? Sparkles
                      return (
                        <li
                          key={item}
                          className="inline-flex items-center gap-2 rounded-lg border border-line bg-white/[0.025] px-2.5 py-1.5 text-[13px] text-fg-soft transition hover:border-line-strong hover:text-fg"
                        >
                          <Icon size={14} className="flex-none text-fg-muted" aria-hidden />
                          {item}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
