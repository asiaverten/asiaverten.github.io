import { ref, readonly } from 'vue'

/**
 * Состояние каталога живёт в адресе, чтобы любую выборку можно было отправить клиенту ссылкой:
 *   #/                         весь каталог
 *   #/lessons                  раздел
 *   #/lessons/master-klassy-na-motivy   категория раздела
 *   #/item/lesson/poppy        открытая карточка товара
 *   ?q=роза в конце хеша       поиск, например #/lessons?q=роза
 */
export interface RouteState {
  section: string | null
  category: string | null
  item: string | null
  q: string
}

function parse(hash: string): RouteState {
  const raw = hash.replace(/^#\/?/, '')
  const [path = '', query = ''] = raw.split('?')
  const q = new URLSearchParams(query).get('q') ?? ''
  const parts = path.split('/').filter(Boolean).map(decodeURIComponent)
  if (parts[0] === 'item' && parts.length >= 3) {
    return { section: null, category: null, item: `${parts[1]}/${parts[2]}`, q }
  }
  return { section: parts[0] ?? null, category: parts[1] ?? null, item: null, q }
}

export function buildHash(s: Partial<RouteState>): string {
  let path = s.item
    ? `item/${s.item}`
    : [s.section, s.section && s.category].filter(Boolean).join('/')
  if (s.q && !s.item) path += `?${new URLSearchParams({ q: s.q })}`
  return `#/${path}`
}

const state = ref<RouteState>(parse(location.hash))
window.addEventListener('hashchange', () => { state.value = parse(location.hash) })

export function useHashRoute() {
  function go(next: Partial<RouteState>, opts: { replace?: boolean } = {}) {
    const hash = buildHash(next)
    if (hash === location.hash || (hash === '#/' && !location.hash)) return
    if (opts.replace) {
      history.replaceState(history.state, '', hash)
      state.value = parse(hash)
    } else {
      location.hash = hash
    }
  }
  return { route: readonly(state), go }
}
