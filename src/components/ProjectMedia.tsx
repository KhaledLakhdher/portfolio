import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import type { ProjectMedia as Media } from '../data/content'

type Props = { media?: Media; label: string; name: string; hue: string }

/** Project visual inside a minimal window frame: a muted looping demo, a screenshot, or a chart. */
export default function ProjectMedia({ media, label, name, hue }: Props) {
  const reduce = useReducedMotion()
  const videoRef = useRef<HTMLVideoElement>(null)

  // Play only while on screen, never for reduced-motion users.
  useEffect(() => {
    const v = videoRef.current
    if (!v || reduce) return
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.35 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [reduce])

  return (
    <div className="relative">
      {/* Project-coloured glow behind the frame */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-6 rounded-[2rem] opacity-40 blur-3xl transition duration-500 group-hover:opacity-60"
        style={{ background: `radial-gradient(closest-side, ${hue}33, transparent)` }}
      />
      <div className="relative overflow-hidden rounded-xl border border-line-strong bg-surface-2 shadow-lift">
        <div className="flex items-center gap-2 border-b border-line px-3.5 py-2.5">
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="ml-2 truncate font-mono text-[10.5px] text-fg-faint">{name}</span>
        </div>

        {media?.kind === 'video' && (
          <video
            ref={videoRef}
            src={media.src}
            poster={media.poster}
            muted
            loop
            playsInline
            preload="none"
            aria-label={label}
            className="aspect-video w-full bg-black object-cover"
          />
        )}

        {media?.kind === 'image' && (
          <img src={media.src} alt={media.alt} loading="lazy" className="aspect-video w-full object-contain p-2" />
        )}

        {media?.kind === 'bars' && (
          <figure className="aspect-video p-5">
            <div className="space-y-3">
              {media.bars.map((b) => (
                <div key={b.label}>
                  <div className="mb-1 flex justify-between font-mono text-[11px] text-fg-soft">
                    <span>{b.label}</span>
                    <span>{b.value}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5">
                    <div className="h-2 rounded-full" style={{ width: `${b.value}%`, background: hue }} />
                  </div>
                </div>
              ))}
            </div>
            <figcaption className="mt-3 text-[12px] text-fg-muted">{media.caption}</figcaption>
          </figure>
        )}

        {/* No recorded demo: an abstract, clearly decorative waveform (used for the voice project) */}
        {!media && (
          <div aria-hidden className="flex aspect-video items-center justify-center gap-[3px] overflow-hidden px-6 sm:gap-[5px] sm:px-10">
            {Array.from({ length: 36 }).map((_, i) => (
              <span
                key={i}
                className="w-[3px] flex-none origin-center animate-wave rounded-full sm:w-[5px]"
                style={{
                  height: `${22 + Math.round(58 * Math.abs(Math.sin(i * 0.55)))}%`,
                  animationDelay: `${(i % 9) * 0.12}s`,
                  background: `linear-gradient(to top, ${hue}55, ${hue})`,
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
