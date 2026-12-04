import { shallowRef, ref } from 'vue'
import type { Catalog } from '@/types'
import { applyPriceEdits, loadPriceEdits } from '@/prices'

const catalog = shallowRef<Catalog | null>(null)
const error = ref<string | null>(null)
let pending: Promise<void> | null = null

export function useCatalog() {
  if (!pending) {
    const base = import.meta.env.BASE_URL
    const edits = loadPriceEdits(`${base}prices.csv`)
    pending = fetch(`${base}catalog.json`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json() as Promise<Catalog>
      })
      .then(async (data) => {
        catalog.value = { ...data, items: applyPriceEdits(data.items, await edits) }
      })
      .catch((e: unknown) => {
        error.value = e instanceof Error ? e.message : String(e)
        pending = null
      })
  }
  return { catalog, error }
}
