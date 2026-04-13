export type UtmContext = {
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_content?: string
}

const STORAGE_KEY = 'study_promo_utm'
const KEYS: (keyof UtmContext)[] = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']

export function readStoredUtm(): UtmContext {
  if (typeof window === 'undefined') return {}
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as UtmContext) : {}
  } catch {
    return {}
  }
}

export function mergeAndStoreUtm(search: string): UtmContext {
  if (typeof window === 'undefined') return {}
  const params = new URLSearchParams(search)
  const incoming: UtmContext = {}
  KEYS.forEach((key) => {
    const value = params.get(key)
    if (value) incoming[key] = value
  })
  const merged = { ...readStoredUtm(), ...incoming }
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged))
  } catch {
    /* ignore */
  }
  return merged
}
