import Link from 'next/link'
import type { Dict, Locale } from '@/lib/i18n/types'
import { PRIVACY_PATH } from '@/lib/privacy'

type StatusBarProps = {
  section?: string
  xp?: string
  locale: Locale
  t: Dict
}

export function StatusBar({ section = '#readme', xp = '10+ yrs', locale, t }: StatusBarProps) {
  return (
    <footer
      aria-label={t.a11y.statusBar}
      className="sticky bottom-0 z-20 flex h-[calc(28px+env(safe-area-inset-bottom))] items-center gap-4 border-t border-profile-line-2 bg-profile-bg-2/95 px-4 pb-[env(safe-area-inset-bottom)] font-mono text-[11px] text-profile-muted backdrop-blur"
    >
      <span className="text-profile-fg-2" aria-live="polite">
        {section}
      </span>
      <span aria-hidden="true" className="text-profile-muted-2">·</span>
      <span>{xp}</span>

      <Link
        href={PRIVACY_PATH[locale]}
        className="ml-auto inline-flex h-full items-center hover:text-profile-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-profile-accent"
      >
        {t.statusBar.privacy}
      </Link>

      <ul
        aria-label={t.a11y.keyboardShortcuts}
        className="hidden md:flex items-center gap-3"
      >
        <li>
          <kbd className="font-mono">j/k</kbd> {t.statusBar.nav}
        </li>
        <li>
          <kbd className="font-mono">↵</kbd> {t.statusBar.open}
        </li>
        <li>
          <kbd className="font-mono">⌘K</kbd> {t.statusBar.search}
        </li>
        <li>
          <kbd className="font-mono">esc</kbd> {t.statusBar.close}
        </li>
      </ul>
    </footer>
  )
}
