import Link from 'next/link'
import type { Locale } from '@/lib/i18n/types'
import { PRIVACY_CONTACT, PRIVACY_PATH, PRIVACY_UPDATED, privacyDocs } from '@/lib/privacy'

const linkClass =
  'text-profile-accent underline underline-offset-4 decoration-profile-line-3 hover:decoration-profile-accent'
const navClass = 'inline-flex min-h-11 items-center text-profile-muted hover:text-profile-accent'

export function PrivacyPage({ locale }: { locale: Locale }) {
  const doc = privacyDocs[locale]
  const other: Locale = locale === 'ko' ? 'en' : 'ko'

  return (
    // 루트 레이아웃의 lang 은 en 으로 고정되어 있어 이 화면의 언어를 여기서 밝힌다
    <div lang={locale} className="min-h-screen bg-profile-bg font-sans text-profile-fg">
      <div className="mx-auto max-w-2xl px-4 pb-20 pt-4 sm:px-6">
        <nav className="flex items-center justify-between font-mono text-xs">
          <Link href={locale === 'ko' ? '/ko/' : '/'} className={navClass}>
            ← {doc.home}
          </Link>
          <Link href={PRIVACY_PATH[other]} hrefLang={other} lang={other} className={navClass}>
            {doc.otherLang}
          </Link>
        </nav>

        <main className="break-keep">
          <h1 className="mt-8 text-2xl font-semibold tracking-tight">{doc.title}</h1>
          <p className="mt-3 text-[15px] leading-7 text-profile-fg-2">{doc.intro}</p>

          {doc.sections.map(section => (
            <section key={section.id} id={section.id} className="mt-9">
              <h2 className="text-base font-semibold">{section.title}</h2>
              {section.body.map(text => (
                <p key={text} className="mt-2 text-[15px] leading-7 text-profile-fg-2">
                  {text}
                </p>
              ))}
              {section.links && (
                <ul className="mt-2 flex flex-wrap gap-x-5 text-sm">
                  {section.links.map(link => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex min-h-9 items-center ${linkClass}`}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section id="contact" className="mt-9">
            <h2 className="text-base font-semibold">{doc.contact}</h2>
            <p className="mt-2 text-[15px] leading-7">
              <a href={`mailto:${PRIVACY_CONTACT}`} className={linkClass}>
                {PRIVACY_CONTACT}
              </a>
            </p>
          </section>

          <p className="mt-10 text-xs text-profile-muted">
            {doc.updated} <time dateTime={PRIVACY_UPDATED}>{PRIVACY_UPDATED}</time>
          </p>
        </main>
      </div>
    </div>
  )
}

export function privacyMetadata(locale: Locale) {
  const doc = privacyDocs[locale]
  const title = `${doc.title} · ${doc.home}`
  return {
    title,
    description: doc.description,
    alternates: {
      canonical: PRIVACY_PATH[locale],
      languages: { en: PRIVACY_PATH.en, ko: PRIVACY_PATH.ko, 'x-default': PRIVACY_PATH.en },
    },
    openGraph: {
      title,
      description: doc.description,
      url: PRIVACY_PATH[locale],
      locale: locale === 'ko' ? 'ko_KR' : 'en_US',
    },
  }
}
