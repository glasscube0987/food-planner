import type { Ingredient, Recipe } from './types'

/**
 * Ravintoarvoarvio reseptin aineksista. Arvot ovat pyöristettyjä keskiarvoja raa'alle
 * tai kuivalle ainekselle, joten tulos on suuntaa antava eikä korvaa pakkausmerkintöjä.
 */
type Food = {
  /** Energia, kcal / 100 g. */
  kcal: number
  /** Proteiini, g / 100 g. */
  protein: number
  /** Paino grammoina: desilitra, kappale ja myyntipakkaus (tölkeissä valutettu paino). */
  dl?: number
  piece?: number
  pack?: number
}

const f = (kcal: number, protein: number, weights: Omit<Food, 'kcal' | 'protein'> = {}): Food => ({ kcal, protein, ...weights })

/** Mausteet ja muut, joiden energia ja proteiini ovat annoksessa merkityksettömiä. */
const NEGLIGIBLE = [
  'suola', 'vesi', 'pippuri', 'maustepippuri', 'mustapippuri', 'laakerinlehti', 'liemikuutio', 'kasvisliemikuutio',
  'lihaliemikuutio', 'kanaliemikuutio', 'kalaliemikuutio', 'juustokumina', 'garam masala', 'kurkuma', 'kaneli',
  'kardemumma', 'currymauste', 'chilijauhe', 'chilihiutale', 'kuivattu chili', 'paprikajauhe', 'savupaprikajauhe',
  'korianterijauhe', 'korianteri', 'persilja', 'tilli', 'basilika', 'minttu', 'meirami', 'oregano', 'timjami', 'rosmariini',
  'fenkolinsiemen', 'ras el hanout', 'ruokasooda', 'kuivahiiva', 'leivinjauhe', 'tacomauste', 'sinappi', 'nori-levä',
  'etikka', 'viinietikka', 'balsamiviinietikka', 'punaviinietikka', 'riisiviinietikka', 'inkivääri', 'chilitahna', 'chili',
  'kapris', 'sitruunaruohotahna',
]

const FOODS: Record<string, Food> = {
  // Liha ja kala
  jauheliha: f(200, 19), 'broilerin jauheliha': f(150, 19), 'kanan jauheliha': f(150, 19),
  naudanliha: f(150, 21), porsaanliha: f(180, 20), broileri: f(110, 22), 'broilerin suikale': f(110, 22), kana: f(110, 22),
  kinkku: f(110, 18), nakki: f(240, 11), makkara: f(250, 11), pekoni: f(300, 15),
  lohi: f(200, 19), kirjolohi: f(180, 19), 'valkoinen kalafilee': f(80, 18), seiti: f(75, 17), silakkafilee: f(120, 17),
  tonnikala: f(110, 25, { pack: 140 }), kalapuikko: f(200, 12), katkarapu: f(75, 17),
  // Kasviproteiinit
  tofu: f(130, 14), 'marinoitu tofu': f(160, 15), silkkitofu: f(55, 5), tempe: f(180, 19),
  kasvisjauheliha: f(180, 17), härkäpapusuikale: f(180, 17, { pack: 250 }), soijarouhe: f(340, 48, { dl: 35 }),
  kikherne: f(125, 7, { pack: 230, dl: 65 }), 'kuivattu kikherne': f(360, 20, { dl: 80 }),
  kidneypavut: f(110, 8, { pack: 230 }), mustapapu: f(110, 8, { pack: 230 }), papu: f(110, 8, { pack: 230 }), pakastepapu: f(35, 2),
  linssi: f(340, 24, { dl: 85 }), 'punainen linssi': f(340, 24, { dl: 85 }), 'kuivattu linssi': f(340, 24, { dl: 85 }),
  'kuivattu vihreä linssi': f(340, 24, { dl: 85 }), 'ruskea linssi': f(100, 8, { pack: 240 }), herne: f(80, 5.5, { dl: 60 }),
  // Maito ja muna
  kananmuna: f(140, 12.5, { piece: 55 }), maito: f(46, 3.4, { dl: 103 }), kauramaito: f(45, 1, { dl: 103 }),
  kasvimaito: f(45, 1.5, { dl: 103 }), soijamaito: f(40, 3.3, { dl: 103 }), ruokakerma: f(160, 3, { dl: 100 }),
  kuohukerma: f(340, 2, { dl: 100 }), kaurakerma: f(150, 1, { dl: 100 }), kasvikerma: f(150, 1, { dl: 100 }),
  kermaviili: f(120, 3, { pack: 200, dl: 100 }), smetana: f(340, 2.5, { pack: 200, dl: 100 }), kaurafraiche: f(180, 1.5, { pack: 200, dl: 100 }),
  'turkkilainen kaurajogurtti': f(120, 2, { dl: 100 }), jogurtti: f(60, 4, { dl: 100 }), raejuusto: f(80, 12, { pack: 200 }), rahka: f(60, 10, { pack: 250, dl: 100 }),
  juusto: f(330, 26), juustoraaste: f(330, 26), parmesaani: f(390, 33), mozzarella: f(250, 18), halloumi: f(320, 22),
  homejuusto: f(350, 20), vuohenjuusto: f(290, 18), feta: f(270, 16), 'vegaaninen juustoraaste': f(280, 1),
  voi: f(730, 0.5, { dl: 95 }),
  // Vilja ja peruna
  peruna: f(77, 2, { piece: 90 }), bataatti: f(86, 1.6, { piece: 250 }), pasta: f(355, 12), makaroni: f(355, 12, { dl: 40 }), spagetti: f(355, 12),
  tagliatelle: f(355, 12), lasagnelevy: f(355, 12, { piece: 18 }), nuudeli: f(350, 11), riisinuudeli: f(355, 7),
  riisi: f(355, 7, { dl: 85 }), basmatiriisi: f(355, 8, { dl: 85 }), kuskus: f(360, 12, { dl: 75 }), vehnäjauho: f(345, 11, { dl: 65 }),
  ruisjauho: f(320, 9, { dl: 55 }), perunajauho: f(330, 0, { dl: 80 }), korppujauho: f(360, 11, { dl: 60 }), kaurahiutale: f(370, 13, { dl: 40 }),
  tortilla: f(310, 8, { piece: 40 }), hampurilaissämpylä: f(270, 9, { piece: 60 }), leipä: f(240, 8, { piece: 35 }), nachot: f(490, 6, { pack: 200 }),
  // Kasvikset ja hedelmät
  sipuli: f(35, 1.2, { piece: 90 }), punasipuli: f(35, 1.2, { piece: 90 }), salottisipuli: f(40, 1.5, { piece: 25 }), kevätsipuli: f(30, 1.8, { piece: 20 }),
  valkosipulinkynsi: f(130, 6, { piece: 4 }), porkkana: f(35, 0.7, { piece: 80 }), purjo: f(30, 2, { piece: 200 }), lanttu: f(35, 1, { piece: 500 }),
  valkokaali: f(27, 1.2, { piece: 1000 }), lehtikaali: f(40, 3.5), pinaatti: f(20, 2.8), pakastepinaatti: f(22, 2.8), salaatti: f(15, 1.2, { pack: 100 }),
  jäävuorisalaatti: f(14, 0.9, { piece: 400 }), kurkku: f(12, 0.7, { piece: 350 }), tomaatti: f(20, 0.8, { piece: 100 }), kirsikkatomaatti: f(25, 1),
  tomaattimurska: f(25, 1.2, { pack: 400, dl: 100 }), 'paseerattu tomaatti': f(30, 1.4, { pack: 500, dl: 100 }), tomaattikastike: f(45, 1.4, { dl: 100, pack: 400 }),
  tomaattipyree: f(90, 4.5, { dl: 110, pack: 70 }), salsakastike: f(40, 1.3, { pack: 230 }), paprika: f(28, 1, { piece: 180 }), kesäkurpitsa: f(18, 1.3, { piece: 300 }),
  munakoiso: f(22, 1, { piece: 300 }), fenkoli: f(27, 1.2, { piece: 250 }), herkkusieni: f(25, 3), maissi: f(90, 3, { pack: 150 }), punajuuri: f(40, 1.5, { piece: 100 }),
  'maa-artisokka': f(60, 2), wokkivihannes: f(35, 1.8, { pack: 250 }), avokado: f(170, 2, { piece: 140 }), oliivi: f(140, 1, { pack: 150, dl: 65 }), 'vihreä oliivi': f(140, 1, { pack: 150, dl: 65 }),
  sitruuna: f(30, 0.7, { piece: 80 }), sitruunamehu: f(25, 0.4, { dl: 100 }), lime: f(30, 0.6, { piece: 50 }), appelsiini: f(47, 0.9, { piece: 150 }),
  granaattiomena: f(75, 1.5, { piece: 150 }), rusina: f(300, 3, { dl: 60 }), 'kuivattu aprikoosi': f(240, 3.5, { dl: 65 }), puolukkahillo: f(160, 0.3, { dl: 120 }),
  // Rasvat, siemenet, kastikkeet ja makeutus
  öljy: f(885, 0, { dl: 91 }), oliiviöljy: f(885, 0, { dl: 91 }), rypsiöljy: f(885, 0, { dl: 91 }), seesamiöljy: f(885, 0, { dl: 91 }),
  kookosmaito: f(180, 1.7, { pack: 400, dl: 100 }), kookoskerma: f(210, 2, { pack: 250, dl: 100 }), kookoshiutale: f(650, 7, { dl: 30 }),
  maapähkinä: f(600, 26, { pack: 100, dl: 60 }), saksanpähkinä: f(670, 15, { dl: 45 }), pinjansiemen: f(670, 14, { pack: 50, dl: 60 }),
  auringonkukansiemen: f(600, 21, { dl: 60 }), seesaminsiemen: f(600, 18, { dl: 60 }), tahini: f(620, 20, { dl: 100 }),
  pesto: f(420, 4.5, { pack: 190, dl: 100 }), majoneesi: f(650, 1, { dl: 95 }), 'vegaaninen majoneesi': f(600, 0.5, { dl: 95 }),
  soijakastike: f(60, 8, { dl: 115 }), misotahna: f(200, 12, { dl: 115 }), tamarinditahna: f(240, 3, { dl: 115 }), ravintohiiva: f(350, 48, { dl: 25 }),
  sokeri: f(400, 0, { dl: 85 }), ruokosokeri: f(400, 0, { dl: 85 }), fariinisokeri: f(390, 0, { dl: 70 }), siirappi: f(310, 0, { dl: 140 }), hunaja: f(320, 0.4, { dl: 140 }),
  'tumma suklaa': f(560, 8), punaviini: f(80, 0.1, { dl: 100 }),
}

for (const name of NEGLIGIBLE) FOODS[name] = f(0, 0, { dl: 100, piece: 1, pack: 1 })

const KEYS = Object.keys(FOODS).sort((a, b) => b.length - a.length)

/**
 * Etsii aineksen taulukosta: ensin täsmällinen nimi, sitten pisin taulukon nimi, joka
 * sisältyy ainekseen ("jauhelihaa", "naudan jauheliha"). Lyhyet nimet vaativat täsmäyksen.
 */
export const findFood = (name: string): Food | undefined => {
  const n = name.trim().toLowerCase().replace(/\s+/g, ' ')
  if (Object.hasOwn(FOODS, n)) return FOODS[n]
  const key = KEYS.find(k => k.length >= 4 && n.includes(k))
  return key ? FOODS[key] : undefined
}

const ML: Record<string, number> = { ml: 1, cl: 10, dl: 100, l: 1000, rkl: 15, tl: 5, tbsp: 15, tsp: 5 }
const PACKS = new Set(['prk', 'pkt', 'pss', 'tlk', 'rs', 'ruukku', 'nippu'])

/** Aineksen paino grammoina, tai undefined kun sitä ei voi päätellä. */
const grams = ({ amount, unit }: Ingredient, food: Food): number | undefined => {
  if (amount === undefined || !Number.isFinite(amount)) return undefined
  const u = (unit ?? '').trim().toLowerCase()
  if (u === 'g') return amount
  if (u === 'kg') return amount * 1000
  if (u in ML) return food.dl === undefined ? undefined : (amount * ML[u]! * food.dl) / 100
  if (PACKS.has(u)) return food.pack === undefined ? undefined : amount * food.pack
  if (u === '' || u === 'kpl') return food.piece === undefined ? undefined : amount * food.piece
  return undefined
}

export type Nutrition = {
  /** Yhden annoksen energia (kcal) ja proteiini (g), kun resepti jaetaan annosmäärälleen. */
  kcal: number
  protein: number
  /** Ainekset, joita arvio ei sisällä, koska ainesta tai sen määrää ei tunneta. */
  missing: string[]
}

/** Annoksen ravintoarvoarvio, tai null kun alle puolet aineksista tunnetaan. */
export const estimate = (recipe: Pick<Recipe, 'ingredients' | 'servings'>): Nutrition | null => {
  let kcal = 0
  let protein = 0
  const missing: string[] = []
  for (const i of recipe.ingredients) {
    const food = findFood(i.name)
    if (food && food.kcal === 0) continue
    const g = food && grams(i, food)
    if (!food || g === undefined) {
      missing.push(i.name)
      continue
    }
    kcal += (g * food.kcal) / 100
    protein += (g * food.protein) / 100
  }
  if (kcal === 0 || missing.length * 2 > recipe.ingredients.length) return null
  const servings = Math.max(1, recipe.servings)
  return { kcal: kcal / servings, protein: protein / servings, missing }
}

/** Yhden päivällisen henkilökohtainen tavoite. */
export type MealGoal = { protein: number; kcal: number }

export type Portion = {
  /** Montako reseptin annosta syödään, neljäsosan tarkkuudella. */
  servings: number
  /** Raejuustoa lisäksi, g; 0 kun ruoka riittää sellaisenaan. */
  cottageCheese: number
  kcal: number
  protein: number
}

const CHEESE = FOODS.raejuusto!
const MAX_CHEESE = 150
const MIN_SERVINGS = 0.75
const MAX_SERVINGS = 2

/**
 * Oma annos: niin iso annos, että proteiinitavoite täyttyy ylittämättä energiaa. Jos ruoassa
 * on energiaan nähden liian vähän proteiinia, annosta pienennetään ja loput proteiinista
 * otetaan raejuustosta. Määrät pidetään tavallisen aterian rajoissa, joten vähäproteiinisella
 * ruoalla tavoite voi jäädä vajaaksi: se tasataan päivän muilla aterioilla.
 */
export const ownPortion = (n: Nutrition, goal: MealGoal): Portion => {
  const limit = (x: number) => Math.min(MAX_SERVINGS, Math.max(MIN_SERVINGS, x))
  const perGram = CHEESE.kcal / CHEESE.protein
  const byProtein = Math.ceil((goal.protein / Math.max(n.protein, 0.1)) * 4 - 0.2) / 4
  let servings: number
  if (byProtein * n.kcal <= goal.kcal * 1.05) {
    servings = limit(byProtein)
  } else {
    // Energiasta varataan osa raejuustolle: x·kcal + (tavoite − x·prot)·perGram = energiatavoite.
    const slope = n.kcal - n.protein * perGram
    const room = goal.kcal - goal.protein * perGram
    const mixed = slope > 0 ? room / slope : goal.kcal / n.kcal
    const withMaxCheese = (goal.kcal - (MAX_CHEESE * CHEESE.kcal) / 100) / n.kcal
    servings = limit(Math.floor(Math.max(mixed, withMaxCheese) * 4 + 1e-9) / 4)
  }
  const short = goal.protein - servings * n.protein
  const cottageCheese = short < 4 ? 0 : Math.min(MAX_CHEESE, Math.max(50, Math.round((short / CHEESE.protein) * 4) * 25))
  return {
    servings,
    cottageCheese,
    kcal: servings * n.kcal + (cottageCheese * CHEESE.kcal) / 100,
    protein: servings * n.protein + (cottageCheese * CHEESE.protein) / 100,
  }
}

/** Kcal kymmenen ja proteiini gramman tarkkuudella: arvio ei ole tarkempi. */
export const nutritionText = ({ kcal, protein }: { kcal: number; protein: number }): string =>
  `noin ${Math.round(protein)} g proteiinia, ${Math.round(kcal / 10) * 10} kcal`

/** Esim. "1,25 annosta + 100 g raejuustoa". */
export const portionText = ({ servings, cottageCheese }: Portion): string =>
  `${String(servings).replace('.', ',')} ${servings === 1 ? 'annos' : 'annosta'}${cottageCheese > 0 ? ` + ${cottageCheese} g raejuustoa` : ''}`
