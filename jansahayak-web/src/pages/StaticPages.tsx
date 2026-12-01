import { useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

// Set this to the email address where you want to receive messages.
const CONTACT_EMAIL = 'YOUR-EMAIL@example.com'

const STEPS = ['s1', 's2', 's3', 's4', 's5', 's6']
const RESULTS = ['r1', 'r2', 'r3', 'r4']
const DOES = ['do1', 'do2', 'do3', 'do4']

const card = 'rounded-xl border border-slate-200 bg-white p-5'

function Shell({ titleKey, children }: { titleKey: string; children: ReactNode }) {
  const { t } = useTranslation()
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-navy-900">{t(titleKey)}</h1>
      <div className="mt-6 space-y-6 text-slate-700">{children}</div>
    </div>
  )
}

export function HowItWorks() {
  const { t } = useTranslation()
  return (
    <Shell titleKey="nav.how">
      <ol className="space-y-3">
        {STEPS.map((s, i) => (
          <li key={s} className={`${card} flex gap-4`}>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-700 text-sm font-bold text-white">
              {i + 1}
            </span>
            <div>
              <h2 className="font-semibold text-navy-900">{t(`sp.how.${s}.t`)}</h2>
              <p className="mt-1 text-sm">{t(`sp.how.${s}.d`)}</p>
            </div>
          </li>
        ))}
      </ol>
      <section className={card}>
        <h2 className="font-semibold text-navy-900">{t('sp.how.resultsTitle')}</h2>
        <dl className="mt-3 space-y-2 text-sm">
          {RESULTS.map((r) => (
            <div key={r}>
              <dt className="font-medium text-navy-900">{t(`sp.how.${r}.t`)}</dt>
              <dd>{t(`sp.how.${r}.d`)}</dd>
            </div>
          ))}
        </dl>
      </section>
      <p className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">{t('notice')}</p>
      <p>
        {t('sp.how.ready')}{' '}
        <Link to="/register" className="font-medium text-navy-700 underline">
          {t('sp.how.create')}
        </Link>{' '}
        {t('sp.how.or')}{' '}
        <Link to="/schemes" className="font-medium text-navy-700 underline">
          {t('sp.how.explore')}
        </Link>
      </p>
    </Shell>
  )
}

export function About() {
  const { t } = useTranslation()
  return (
    <Shell titleKey="nav.about">
      <section className={card}>
        <h2 className="font-semibold text-navy-900">{t('sp.about.whyTitle')}</h2>
        <p className="mt-2 text-sm">{t('sp.about.whyText')}</p>
      </section>
      <section className={card}>
        <h2 className="font-semibold text-navy-900">{t('sp.about.doTitle')}</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
          {DOES.map((d) => (
            <li key={d}>{t(`sp.about.${d}`)}</li>
          ))}
        </ul>
      </section>
      <section className={card}>
        <h2 className="font-semibold text-navy-900">{t('sp.about.notTitle')}</h2>
        <p className="mt-2 text-sm">{t('sp.about.notText')}</p>
      </section>
      <section className={card}>
        <h2 className="font-semibold text-navy-900">{t('sp.about.infoTitle')}</h2>
        <p className="mt-2 text-sm">{t('sp.about.infoText')}</p>
        <p className="mt-2 text-sm">
          <Link to="/privacy" className="font-medium text-navy-700 underline">
            {t('sp.about.privacyLink')}
          </Link>
        </p>
      </section>
      <p className="text-sm text-slate-600">{t('sp.about.early')}</p>
    </Shell>
  )
}

export function Contact() {
  const { t } = useTranslation()
  const [name, setName] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (message.trim().length < 5) {
      setError(t('sp.contact.errShort'))
      return
    }
    setError('')
    const body = `${message.trim()}\n\n${name.trim() ? '- ' + name.trim() : ''}`
    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject.trim() || t('sp.contact.defaultSubject'))}` +
      `&body=${encodeURIComponent(body)}`
  }

  const input = 'mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm'
  return (
    <Shell titleKey="nav.contact">
      <p className="text-sm">{t('sp.contact.intro')}</p>
      <form onSubmit={onSubmit} className={`${card} space-y-4`}>
        <label className="block text-sm font-medium">
          {t('sp.contact.name')}
          <input className={input} value={name} onChange={(e) => setName(e.target.value)} maxLength={80} />
        </label>
        <label className="block text-sm font-medium">
          {t('sp.contact.subject')}
          <input className={input} value={subject} onChange={(e) => setSubject(e.target.value)} maxLength={120} />
        </label>
        <label className="block text-sm font-medium">
          {t('sp.contact.message')}
          <textarea className={input} rows={5} value={message} onChange={(e) => setMessage(e.target.value)} maxLength={2000} />
        </label>
        {error && (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}
        <button
          type="submit"
          className="rounded-xl bg-brand-700 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-900"
        >
          {t('sp.contact.send')}
        </button>
        <p className="text-xs text-slate-500">{t('sp.contact.mailNote')}</p>
      </form>
      <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">{t('sp.contact.emergency')}</p>
    </Shell>
  )
}