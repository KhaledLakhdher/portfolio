import Reveal from './Reveal'

type Props = {
  index?: string
  eyebrow: string
  title: string
  description?: string
  className?: string
}

/** Section title block: a numbered mono label, a heading and an optional lead. */
export default function SectionHeader({ index, eyebrow, title, description, className = '' }: Props) {
  return (
    <Reveal className={`max-w-2xl ${className}`}>
      <span className="eyebrow">
        {index && <span className="text-accent">{index}</span>}
        {index && <span className="h-px w-6 bg-line-strong" />}
        {eyebrow}
      </span>
      <h2 className="heading mt-4">{title}</h2>
      {description && <p className="mt-4 text-[15px] leading-relaxed text-fg-muted sm:text-base">{description}</p>}
    </Reveal>
  )
}
