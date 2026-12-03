import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { supabase } from './supabase'

export type SchemeTr = {
  scheme_slug: string
  title_local: string | null
  description: string | null
  benefits: string | null
  application_process: string | null
}

// Loads Kannada or Hindi text for the given scheme slugs.
// English uses the original text from the schemes table.
export function useSchemeTranslations(slugs: string[]): Record<string, SchemeTr> {
  const { i18n } = useTranslation()
  const lang = i18n.language
  const [map, setMap] = useState<Record<string, SchemeTr>>({})
  const key = slugs.join('|')

  useEffect(() => {
    if (lang === 'en' || slugs.length === 0) {
      setMap({})
      return
    }
    let cancelled = false
    supabase
      .from('scheme_translations')
      .select('scheme_slug, title_local, description, benefits, application_process')
      .eq('lang', lang)
      .in('scheme_slug', slugs)
      .then(({ data }) => {
        if (cancelled) return
        const next: Record<string, SchemeTr> = {}
        for (const r of (data ?? []) as SchemeTr[]) next[r.scheme_slug] = r
        setMap(next)
      })
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, lang])

  return map
}