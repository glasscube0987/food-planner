import { describe, expect, it } from 'vitest'

import { SEED_RECIPES } from '../data/seedRecipes'
import { estimate, findFood, ownPortion, portionText } from './nutrition'
import { parseIngredientLines } from './parse'
import { parseGoal } from './useMealGoal'

const recipe = (text: string, servings = 4) => ({ ingredients: parseIngredientLines(text), servings })
const goal = { protein: 45, kcal: 650 }

describe('findFood', () => {
  it('löytää taivutetut ja tarkennetut nimet, mutta ei sekoita eri aineksia', () => {
    expect(findFood('Jauhelihaa')).toBe(findFood('jauheliha'))
    expect(findFood('kasvisjauheliha')).not.toBe(findFood('jauheliha'))
    expect(findFood('kookosmaito')).not.toBe(findFood('maito'))
    expect(findFood('perunajauho')).not.toBe(findFood('peruna'))
    expect(findFood('merilevähiutale')).toBeUndefined()
  })
})

describe('estimate', () => {
  it('laskee annoksen painoista, tilavuuksista ja kappaleista', () => {
    // 400 g jauheliha (800 kcal, 76 g) + 4 kananmunaa (308 kcal, 27,5 g) + 2 dl maitoa (94,8 kcal, 7 g)
    const n = estimate(recipe('400 g jauheliha\n4 kananmuna\n2 dl maito\nsuola'))!
    expect(n.kcal).toBeCloseTo(300.7, 0)
    expect(n.protein).toBeCloseTo(27.6, 0)
    expect(n.missing).toEqual([])
  })

  it('kertoo puuttuvat ainekset ja luopuu arviosta, kun suurin osa on tuntemattomia', () => {
    expect(estimate(recipe('400 g jauheliha\n1 dl ihmejauhe\nrypsiöljy\n1 kg peruna'))!.missing).toEqual(['ihmejauhe', 'rypsiöljy'])
    expect(estimate(recipe('2 cup chicken stock\n1 lb beef\n400 g jauheliha'))).toBeNull()
  })

  it('arvioi kaikki mukana tulevat reseptit uskottavasti', () => {
    for (const r of SEED_RECIPES) {
      const n = estimate(r)
      expect(n, r.name).not.toBeNull()
      expect(n!.kcal, r.name).toBeGreaterThan(150)
      expect(n!.kcal, r.name).toBeLessThan(1100)
      expect(n!.protein * 4, r.name).toBeLessThan(n!.kcal * 0.5)
    }
  })
})

describe('ownPortion', () => {
  it('suurentaa kevyen proteiinipitoisen ruoan annosta ilman lisää', () => {
    expect(ownPortion({ kcal: 330, protein: 25, missing: [] }, goal)).toMatchObject({ servings: 1.75, cottageCheese: 0 })
  })

  it('pysyy järkevissä rajoissa kaikilla resepteillä', () => {
    for (const r of SEED_RECIPES) {
      const own = ownPortion(estimate(r)!, goal)
      expect(own.servings, r.name).toBeGreaterThanOrEqual(0.75)
      expect(own.servings, r.name).toBeLessThanOrEqual(2)
      expect(own.cottageCheese, r.name).toBeLessThanOrEqual(150)
      // Vain pienin sallittu annos saa ylittää energiatavoitteen.
      if (own.servings > 0.75) expect(own.kcal, r.name).toBeLessThanOrEqual(goal.kcal * 1.1)
    }
  })

  it('kirjoittaa annoksen suomeksi', () => {
    expect(portionText({ servings: 1, cottageCheese: 0, kcal: 0, protein: 0 })).toBe('1 annos')
    expect(portionText({ servings: 1.25, cottageCheese: 100, kcal: 0, protein: 0 })).toBe('1,25 annosta + 100 g raejuustoa')
  })
})

describe('parseGoal', () => {
  it('hylkää puutteellisen tallennuksen', () => {
    expect(parseGoal({ protein: 45, kcal: 650 })).toEqual({ protein: 45, kcal: 650 })
    expect(parseGoal({ protein: '45' })).toBeNull()
    expect(parseGoal(null)).toBeNull()
  })
})
