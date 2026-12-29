import { parseIngredientLine } from './parse'

/**
 * Kauppalistan vienti S-kaupat-verkkokauppaan. S-kaupoilla ei ole julkista rajapintaa,
 * jolla ulkopuolinen sovellus voisi täyttää ostoskorin, joten jokaiselle ostokselle
 * avataan kaupan oma haku ja tuote valitaan koriin siellä.
 */
export type OrderRow = {
  /** Kauppalistan avaimet, jotka merkitään, kun tuote on korissa. */
  keys: string[]
  name: string
  amount: string
}

const SEARCH_URL = 'https://www.s-kaupat.fi/hakutulokset?queryString='

/** Ainekset, joita myydään eri nimellä kuin reseptissä. */
const SOLD_AS: Record<string, string> = {
  valkosipulinkynsi: 'valkosipuli',
  'valkosipulin kynsi': 'valkosipuli',
}

/** Hakusana ilman määrää ja tarkennuksia: "2 l maitoa (laktoositon)" → "maitoa". */
export const searchTerm = (name: string): string => {
  const bare = name.replace(/\([^)]*\)/g, ' ').replace(/,\s.*$/, '').replace(/\s+/g, ' ').trim()
  const term = parseIngredientLine(bare)?.name ?? name.trim()
  return SOLD_AS[term.toLowerCase()] ?? term
}

export const searchUrl = (name: string): string => SEARCH_URL + encodeURIComponent(searchTerm(name))

/** Lista puhelimeen lähetettäväksi: jokaisen ostoksen alla on sen hakulinkki. */
export const orderText = (rows: readonly OrderRow[]): string =>
  rows.map(r => `${r.name}${r.amount ? `: ${r.amount}` : ''}\n${searchUrl(r.name)}`).join('\n\n')
