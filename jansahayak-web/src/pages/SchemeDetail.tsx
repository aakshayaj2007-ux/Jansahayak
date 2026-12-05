import { useEffect, useState, type ReactNode } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ExternalLink } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { callFunction, FN } from '../lib/functions'
import { useAuth } from '../auth/AuthContext'
import { useSchemeTranslations } from '../lib/localize'
import { localizeDoc, localizeTarget } from '../i18n/schemeTerms'
import type { EligibilityItem, EligibilityResponse, SchemeFull } from '../lib/schemeMeta'
import { categoryLabel, ELIGIBILITY_META, toList } from '../lib/schemeMeta'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-6">
      <h2 className="text-lg font-semibold text-navy-900">{title}</h2>
      <div className="mt-2 text-slate-700">{children}</div>
    </section>
  )
}

function Steps({ items }: { items: string[] }) {
  return (
    <ol className="list-decimal space-y-1 pl-5">
      {items.map((x, i) => (
        <li key={i}>{x}</li>
      ))}
    </ol>
  )
}

function EligibilityPanel({ item, disclaimer }: { item: EligibilityItem; disclaimer: string }) {
  const { t } = useTranslation()
  const meta = ELIGIBILITY_META[item.category]
  const symbol = { pass: '✓', fail: '✗', missing: '?' } as const
  const color = { pass: 'text-green-700', fail: 'text-red-700', missing: 'text-amber-700' } as const

  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-navy-900">{t('detail.elig.title')}</h2>
      {meta && (
        <span className={`mt-3 inline-block rounded-full px-3 py-1 text-sm ${meta.cls}`}>
          {t(`elig.verdict.${item.category}`, meta.label)}
        </span>
      )}

      {item.checks.length > 0 && (
        <ul className="mt-4 space-y-1.5 text-sm">
          {item.checks.map((c, i) => (
            <li key={i}>
              <span className={`font-bold ${color[c.result]}`}>{symbol[c.result]}</span>{' '}
              <span className="font-medium">
                {t(`detail.rules.${c.rule}`, c.rule.replace('_', ' '))}:
              </span>{' '}
              {c.detail}
            </li>
          ))}
        </ul>
      )}
      {item.checks.some((c) => c.result === 'missing') && (
        <p className="mt-3 text-sm">
          {t('detail.elig.missing')}{' '}
          <Link to="/profile" className="font-medium text-navy-700 underline">
            {t('detail.elig.complete')}
          </Link>
          .
        </p>
      )}

      {(item.conditions_to_confirm.length > 0 || item.exclusions_to_confirm.length > 0) && (
        <div className="mt-4 rounded-xl bg-blue-50 p-4 text-sm text-blue-900">
          <p className="font-medium">{t('detail.elig.confirm')}</p>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            {[...item.conditions_to_confirm, ...item.exclusions_to_confirm].map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
        </div>
      )}
      {item.notes.length > 0 && <p className="mt-3 text-sm text-slate-600">{item.notes.join(' ')}</p>}

      {item.documents && item.documents.length > 0 && (
        <div className="mt-6">
          <h3 className="font-semibold text-navy-900">{t('detail.elig.docsHow')}</h3>
          <div className="mt-2 space-y-3">
            {item.documents.map((d) => (
              <details key={d.slug} className="rounded-xl border border-slate-200 p-3">
                <summary className="cursor-pointer font-medium">{d.document_name}</summary>
                {d.issued_by && (
                  <p className="mt-2 text-sm text-slate-600">
                    {t('detail.elig.issuedBy')}: {d.issued_by}
                  </p>
                )}
                <div className="mt-2 text-sm">
                  <Steps items={toList(d.how_to_get)} />
                </div>
                {d.notes && <p className="mt-2 text-sm text-slate-600">{d.notes}</p>}
                {d.official_url && (
                  <a
                    href={d.official_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-sm text-navy-700 underline"
                  >
                    {t('detail.elig.officialPage')}
                  </a>
                )}
              </details>
            ))}
          </div>
        </div>
      )}

      {item.rights && item.rights.length > 0 && (
        <div className="mt-6">
          <h3 className="font-semibold text-navy-900">{t('detail.elig.rights')}</h3>
          <div className="mt-2 space-y-3">
            {item.rights.map((r) => (
              <details key={r.slug} className="rounded-xl border border-slate-200 p-3">
                <summary className="cursor-pointer font-medium">{r.title}</summary>
                <p className="mt-2 text-xs text-slate-500">{r.citation}</p>
                <p className="mt-2 text-sm">{r.plain_summary}</p>
                <div className="mt-2 text-sm">
                  <Steps items={toList(r.what_you_can_do)} />
                </div>
              </details>
            ))}
          </div>
        </div>
      )}

      {item.grievance_channels && item.grievance_channels.length > 0 && (
        <div className="mt-6">
          <h3 className="font-semibold text-navy-900">{t('detail.elig.grievance')}</h3>
          <div className="mt-2 space-y-3">
            {item.grievance_channels.map((c) => (
              <details key={c.slug} className="rounded-xl border border-slate-200 p-3">
                <summary className="cursor-pointer font-medium">
                  {c.name}
                  {c.helpline ? ` - ${c.helpline}` : ''}
                </summary>
                <div className="mt-2 text-sm">
                  <Steps items={toList(c.how_to_use)} />
                </div>
                {c.time_limits && (
                  <p className="mt-2 text-sm text-slate-600">
                    {t('detail.elig.timeLimits')}: {c.time_limits}
                  </p>
                )}
                {c.cost && (
                  <p className="text-sm text-slate-600">
                    {t('detail.elig.cost')}: {c.cost}
                  </p>
                )}
                {c.escalation && (
                  <p className="text-sm text-slate-600">
                    {t('detail.elig.next')}: {c.escalation}
                  </p>
                )}
                {c.website && (
                  <a
                    href={c.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-sm text-navy-700 underline"
                  >
                    {t('detail.elig.officialWebsite')}
                  </a>
                )}
              </details>
            ))}
          </div>
        </div>
      )}

      <p className="mt-6 text-xs text-slate-500">{disclaimer}</p>
    </div>
  )
}

export default function SchemeDetail() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const { slug } = useParams()
  const navigate = useNavigate()
  const { session } = useAuth()

  const [s, setS] = useState<SchemeFull | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const [saveBusy, setSaveBusy] = useState(false)
  const [checking, setChecking] = useState(false)
  const [checkError, setCheckError] = useState('')
  const [result, setResult] = useState<{ item: EligibilityItem; disclaimer: string } | null>(null)

  const trMap = useSchemeTranslations(slug ? [slug] : [])
  const tr = slug ? trMap[slug] : undefined

  useEffect(() => {
    if (!slug) return
    let cancelled = false
    setLoading(true)
    setError('')
    supabase
      .from('schemes')
      .select('*, scheme_sources(*)')
      .eq('scheme_slug', slug)
      .maybeSingle()
      .then(({ data, error: err }) => {
        if (cancelled) return
        if (err) setError(err.message)
        else setS(data as SchemeFull | null)
        setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [slug])

  useEffect(() => {
    if (!s || !session) return
    supabase
      .from('saved_schemes')
      .select('id')
      .eq('scheme_id', s.id)
      .maybeSingle()
      .then(({ data }) => setSaved(!!data))
  }, [s, session])

  async function toggleSave() {
    if (!s) return
    if (!session) {
      navigate('/login', { state: { from: `/schemes/${s.scheme_slug}` } })
      return
    }
    setSaveBusy(true)
    const res = saved
      ? await supabase.from('saved_schemes').delete().eq('scheme_id', s.id)
      : await supabase.from('saved_schemes').insert({ user_id: session.user.id, scheme_id: s.id })
    setSaveBusy(false)
    if (res.error) setError(res.error.message)
    else setSaved(!saved)
  }

  async function checkEligibility() {
    if (!s) return
    if (!session) {
      navigate('/login', { state: { from: `/schemes/${s.scheme_slug}` } })
      return
    }
    setChecking(true)
    setCheckError('')
    setResult(null)
    const res = await callFunction<EligibilityResponse>(FN.eligibility, { scheme_slug: s.scheme_slug })
    setChecking(false)
    if (res.error) setCheckError(res.error)
    else if (res.data?.results[0]) setResult({ item: res.data.results[0], disclaimer: res.data.disclaimer })
  }

  if (loading) return <p className="px-4 py-20 text-center text-slate-600">{t('ui.loading')}</p>
  if (error) return <p role="alert" className="px-4 py-20 text-center text-red-700">{error}</p>
  if (!s) {
    return (
      <div className="px-4 py-20 text-center">
        <p className="text-slate-700">{t('detail.notFound')}</p>
        <Link to="/schemes" className="mt-3 inline-block text-navy-700 underline">
          {t('detail.backToSchemes')}
        </Link>
      </div>
    )
  }

  const verified = s.verification_status === 'verified'
  const description = tr?.description ?? s.description
  const benefits = tr?.benefits ?? s.benefits
  const process = tr?.application_process ?? s.application_process

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Link to="/schemes" className="text-sm text-navy-700 hover:underline">
        ← {t('detail.back')}
      </Link>

      <div className="mt-3 flex flex-wrap gap-2 text-xs">
        <span className="rounded-full bg-brand-100 px-2.5 py-1 font-medium text-brand-800">
          {t(`opt.category.${s.category}`, categoryLabel(s.category))}
        </span>
        <span className="rounded-full bg-slate-100 px-2.5 py-1">
          {s.government_level === 'central'
            ? t('card.central')
            : `${t('card.state')}${s.state ? ` - ${s.state}` : ''}`}
        </span>
        <span className={`rounded-full px-2.5 py-1 ${verified ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>
          {verified ? t('card.verified') : t('detail.notVerified')}
        </span>
      </div>

      <h1 className="mt-3 text-2xl font-bold text-navy-900 sm:text-3xl">{s.scheme_name}</h1>
      {tr?.title_local && <p className="mt-1 text-lg font-medium text-brand-800">{tr.title_local}</p>}
      {s.department && <p className="mt-1 text-slate-600">{s.department}</p>}

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={toggleSave}
          disabled={saveBusy}
          className="rounded-xl border border-navy-700 px-4 py-2 text-sm font-semibold text-navy-700 hover:bg-slate-50 disabled:opacity-60"
        >
          {saved ? `${t('detail.saved')} ✓` : t('detail.save')}
        </button>
        {s.official_url ? (
          <a
            href={s.official_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-xl bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800"
          >
            {t('detail.apply')} <ExternalLink size={14} aria-hidden="true" />
          </a>
        ) : (
          <span className="rounded-xl bg-slate-100 px-4 py-2 text-sm text-slate-600">{t('detail.noPortal')}</span>
        )}
        <button
          type="button"
          onClick={checkEligibility}
          disabled={checking}
          className="rounded-xl bg-navy-700 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-900 disabled:opacity-60"
        >
          {checking ? t('detail.checking') : t('detail.check')}
        </button>
        <button
          type="button"
          onClick={() =>
            navigate('/ask', { state: { prefill: t('detail.askPrefill', { name: s.scheme_name }) } })
          }
          className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          {t('detail.ask')}
        </button>
      </div>

      {checkError && (
        <p role="alert" className="mt-4 text-sm text-red-700">
          {checkError}{' '}
          {checkError.toLowerCase().includes('profile') && (
            <Link to="/profile" className="font-medium underline">
              {t('schemes.openProfile')}
            </Link>
          )}
        </p>
      )}
      {result && <EligibilityPanel item={result.item} disclaimer={result.disclaimer} />}

      {description && <Section title={t('detail.about')}>{description}</Section>}
      {s.purpose && <Section title={t('detail.purpose')}>{s.purpose}</Section>}
      {benefits && <Section title={t('detail.benefits')}>{benefits}</Section>}
      {s.target_groups && s.target_groups.length > 0 && (
        <Section title={t('detail.who')}>
          {s.target_groups.map((g) => localizeTarget(g, lang)).join(', ')}
        </Section>
      )}
      {s.required_documents && s.required_documents.length > 0 && (
        <Section title={t('detail.docs')}>
          <ul className="list-disc space-y-1 pl-5">
            {s.required_documents.map((d, i) => (
              <li key={i}>{localizeDoc(d, lang)}</li>
            ))}
          </ul>
        </Section>
      )}
      {process && <Section title={t('detail.how')}>{process}</Section>}
      <Section title={t('detail.deadline')}>
        {s.application_deadline ? s.application_deadline : t('detail.noDeadline')}
      </Section>

      {s.scheme_sources && s.scheme_sources.length > 0 && (
        <Section title={t('detail.sources')}>
          <ul className="space-y-1">
            {s.scheme_sources.map((x) => (
              <li key={x.id}>
                <a href={x.source_url} target="_blank" rel="noopener noreferrer" className="text-navy-700 underline">
                  {x.source_name}
                </a>{' '}
                <span className="text-xs text-slate-500">
                  ({t(`detail.status.${x.verification_status}`, x.verification_status)})
                </span>
              </li>
            ))}
          </ul>
        </Section>
      )}
      <p className="mt-6 text-xs text-slate-500">
        {t('detail.lastVerified', {
          date: s.last_verified_at ? s.last_verified_at.slice(0, 10) : t('detail.notVerifiedYet'),
        })}
      </p>
    </div>
  )
}