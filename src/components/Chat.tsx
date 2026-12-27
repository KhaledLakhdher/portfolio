import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bot, Send, Sparkles, ShieldCheck, Database, User } from 'lucide-react'
import SectionHeader from './ui/SectionHeader'
import Reveal from './ui/Reveal'
import { retrieve } from '../data/knowledge'
import { useLang } from '../i18n'

type Message = { id: number; role: 'user' | 'assistant'; content: string; offline?: boolean }

export default function Chat() {
  const { t } = useLang()
  const { suggestions, greeting } = t.chat
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const idRef = useRef(0)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, loading])

  async function sendMessage(text: string) {
    const content = text.trim()
    if (!content || loading) return

    const userMsg: Message = { id: ++idRef.current, role: 'user', content }
    const history = [...messages, userMsg]
    setMessages(history)
    setInput('')
    setLoading(true)

    let reply = ''
    let offline = false
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: history.map((m) => ({ role: m.role, content: m.content })),
        }),
      })
      if (!res.ok) throw new Error(String(res.status))
      const data = await res.json()
      reply = (data.reply ?? '').trim()
      if (!reply) throw new Error('empty')
    } catch {
      // Free, offline-safe fallback: retrieve the most relevant CV snippets.
      reply = retrieve(content).answer
      offline = true
    }

    setMessages((prev) => [
      ...prev,
      { id: ++idRef.current, role: 'assistant', content: reply, offline },
    ])
    setLoading(false)
  }

  return (
    <section id="ai" className="section border-t border-line">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          {/* Left: pitch */}
          <div className="lg:sticky lg:top-24">
            <SectionHeader
              index="04"
              eyebrow={t.chat.eyebrow}
              title={t.chat.title}
              description={t.chat.description}
            />
            <ul className="mt-6 space-y-3">
              {[
                { icon: Database, text: t.chat.features[0] },
                { icon: ShieldCheck, text: t.chat.features[1] },
                { icon: Sparkles, text: t.chat.features[2] },
              ].map((f) => (
                <li key={f.text} className="flex items-start gap-3 text-[14px] text-fg-soft">
                  <span className="mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-md border border-line bg-surface-2 text-accent-soft">
                    <f.icon size={15} />
                  </span>
                  {f.text}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: chat card */}
          <Reveal>
            <div className="flex h-[540px] flex-col overflow-hidden rounded-xl2 border border-line-strong bg-surface shadow-lift">
              {/* header */}
              <div className="flex items-center gap-3 border-b border-line px-5 py-3.5">
                <span className="grid h-9 w-9 place-items-center rounded-lg border border-accent/30 bg-accent/10 text-accent-soft">
                  <Bot size={18} />
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-fg">{t.chat.name}</p>
                  <p className="flex items-center gap-1.5 font-mono text-[11px] text-fg-muted">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {t.chat.status}
                  </p>
                </div>
              </div>

              {/* messages */}
              <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
                <Bubble role="assistant" content={greeting} />

                <AnimatePresence initial={false}>
                  {messages.map((m) => (
                    <motion.div
                      key={m.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <Bubble role={m.role} content={m.content} offline={m.offline ? t.chat.offline : undefined} />
                    </motion.div>
                  ))}
                </AnimatePresence>

                {loading && <Typing />}

                {messages.length === 0 && !loading && (
                  <div className="pt-1">
                    <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-fg-faint">
                      {t.chat.tryAsking}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {suggestions.map((s) => (
                        <button
                          key={s}
                          onClick={() => sendMessage(s)}
                          className="rounded-lg border border-line bg-white/[0.03] px-3 py-1.5 text-left text-[12.5px] text-fg-soft transition hover:border-line-strong hover:text-fg"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* input */}
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  sendMessage(input)
                }}
                className="border-t border-line p-2.5"
              >
                <div className="flex items-end gap-2 rounded-lg border border-line bg-surface-2 px-2.5 py-1 focus-within:border-accent/50">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault()
                        sendMessage(input)
                      }
                    }}
                    rows={1}
                    placeholder={t.chat.placeholder}
                    aria-label={t.chat.inputLabel}
                    className="max-h-24 flex-1 resize-none bg-transparent py-1 text-[13px] text-fg outline-none placeholder:text-fg-faint"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || loading}
                    aria-label={t.chat.send}
                    className="grid h-7 w-7 flex-none place-items-center rounded-md bg-fg text-canvas transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Send size={14} />
                  </button>
                </div>
                <p className="mt-1.5 px-1 text-[11px] text-fg-faint">
                  {t.chat.disclaimer}
                </p>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Bubble({
  role,
  content,
  offline,
}: {
  role: 'user' | 'assistant'
  content: string
  offline?: string
}) {
  const isUser = role === 'user'
  return (
    <div className={`flex items-end gap-2 ${isUser ? 'flex-row-reverse' : ''}`}>
      <span
        className={`grid h-7 w-7 flex-none place-items-center rounded-full ${
          isUser ? 'bg-white/10 text-fg' : 'border border-accent/30 bg-accent/10 text-accent-soft'
        }`}
      >
        {isUser ? <User size={14} /> : <Bot size={14} />}
      </span>
      <div
        className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
          isUser
            ? 'rounded-br-sm bg-accent-deep text-white'
            : 'rounded-bl-sm border border-line bg-surface-2 text-fg-soft'
        }`}
      >
        {content}
        {offline && (
          <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-wider text-fg-faint">
            {offline}
          </span>
        )}
      </div>
    </div>
  )
}

function Typing() {
  return (
    <div className="flex items-end gap-2">
      <span className="grid h-7 w-7 flex-none place-items-center rounded-full border border-accent/30 bg-accent/10 text-accent-soft">
        <Bot size={14} />
      </span>
      <div className="flex gap-1 rounded-2xl rounded-bl-sm border border-line bg-surface-2 px-4 py-3">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 animate-bounce rounded-full bg-fg-muted"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  )
}
