import type { Item } from './types'

const money = new Map<string, Intl.NumberFormat>()

export function hasPrice(item: Item): boolean {
  return !item.hidePrice && (item.status !== 'example' || !!item.priceNote)
}

export function formatPrice(item: Item): string {
  if (item.priceNote) return item.priceNote
  if (item.status === 'free') return 'Бесплатно'
  if (item.status === 'example' || !item.price) return 'Пример работы'
  const { amount, currency } = item.price
  let f = money.get(currency)
  if (!f) {
    f = new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    })
    money.set(currency, f)
  }
  return f.format(amount)
}

export const TYPE_LABEL: Record<Item['type'], string> = {
  product: 'Модель',
  lesson: 'Мастер-класс',
  book: 'Печатная книга',
  ebook: 'Электронная книга',
  onlinelesson: 'Онлайн-курс',
}

export function excerpt(text: string, max = 140): string {
  const flat = text.replace(/\s+/g, ' ').trim()
  if (flat.length <= max) return flat
  return flat.slice(0, flat.lastIndexOf(' ', max)).replace(/[,.;:!—–-]+$/, '') + '…'
}

export function assetUrl(src: string): string {
  return `${import.meta.env.BASE_URL}${src}`
}
