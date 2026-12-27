import { Linkedin, Mail, ArrowUp } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { useLang } from '../i18n'

export default function Footer() {
  const { t, c } = useLang()
  const profile = c.profile
  return (
    <footer className="border-t border-line py-8">
      <div className="container-x flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-[13px] text-fg-muted">
          © {new Date().getFullYear()} {profile.name} <span className="text-fg-faint">· {t.footer.built}</span>
        </p>
        <div className="flex items-center gap-1">
          {[
            { href: profile.github, label: 'GitHub', icon: SiGithub, ext: true },
            { href: profile.linkedin, label: 'LinkedIn', icon: Linkedin, ext: true },
            { href: `mailto:${profile.email}`, label: 'Email', icon: Mail, ext: false },
          ].map(({ href, label, icon: Icon, ext }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              {...(ext ? { target: '_blank', rel: 'noreferrer' } : {})}
              className="grid h-9 w-9 place-items-center rounded-md text-fg-muted transition hover:bg-white/5 hover:text-fg"
            >
              <Icon size={16} />
            </a>
          ))}
          <a
            href="#top"
            aria-label={t.footer.top}
            className="ml-2 grid h-9 w-9 place-items-center rounded-md border border-line text-fg-muted transition hover:border-line-strong hover:text-fg"
          >
            <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  )
}
