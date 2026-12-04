export type ItemType = 'product' | 'lesson' | 'book' | 'ebook' | 'onlinelesson'
export type ItemStatus = 'sale' | 'free' | 'example' | 'soldout'

export interface Picture {
  src: string
  w: number
  h: number
}

export interface Item {
  id: string
  type: ItemType
  section: string
  category: string | null
  title: string
  price: { amount: number; currency: string } | null
  /** Текст вместо цены из таблицы prices.csv, например «по запросу» */
  priceNote?: string | null
  /** В таблице цен стоит «-»: цену не показываем */
  hidePrice?: boolean
  status: ItemStatus
  date: string | null
  url: string
  description: string
  videos: string[]
  thumb: Picture | null
  gallery: Picture[]
}

export interface Category {
  slug: string
  name: string
}

export interface Section {
  slug: string
  name: string
  categories: Category[]
}

export interface Catalog {
  updatedAt: string
  source: string
  sections: Section[]
  items: Item[]
}
