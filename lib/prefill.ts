/**
 * Uppgifter som följer med i länken när en kund kommer från ett samtal
 * med Elin på Elens Robin Hood, till exempel
 * /rorligt-avtal?fran=elin&forbrukning=12000&postnummer=67130
 *
 * Bara tillåtna fält plockas ut och kontrolleras. Uppgifterna visas för
 * kunden och förs vidare till partnerns avtalssteg, så kunden slipper
 * skriva dem igen där partnerns formulär läser dem.
 */

export const PREFILL_KEYS = ['fran', 'avtalstyp', 'forbrukning', 'postnummer', 'bolag'] as const

export type PrefillKey = (typeof PREFILL_KEYS)[number]
export type Prefill = Partial<Record<PrefillKey, string>>

type SearchParams = Record<string, string | string[] | undefined>

function clean(value: string | string[] | undefined, max: number): string | undefined {
  if (typeof value !== 'string') return undefined
  const text = value.replace(/[<>\u0000-\u001F]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max)
  return text || undefined
}

export function pickPrefill(params: SearchParams): Prefill {
  const prefill: Prefill = {}

  const fran = clean(params.fran, 20)
  if (fran) prefill.fran = fran

  if (params.avtalstyp === 'fast' || params.avtalstyp === 'rorligt') {
    prefill.avtalstyp = params.avtalstyp
  }

  const forbrukning = clean(params.forbrukning, 6)
  if (forbrukning && /^\d+$/.test(forbrukning)) prefill.forbrukning = forbrukning

  const postnummer = typeof params.postnummer === 'string' ? params.postnummer.replace(/\D/g, '') : ''
  if (/^\d{5}$/.test(postnummer)) prefill.postnummer = postnummer

  const bolag = clean(params.bolag, 60)
  if (bolag) prefill.bolag = bolag

  return prefill
}

export function fromElin(prefill: Prefill): boolean {
  return prefill.fran === 'elin'
}

/** Lägger uppgifterna på partnerlänken utan att ändra något annat i den. */
export function forwardUrl(base: string, prefill: Prefill): string {
  const url = new URL(base)
  for (const key of PREFILL_KEYS) {
    const value = prefill[key]
    if (value) url.searchParams.set(key, value)
  }
  return url.toString()
}
