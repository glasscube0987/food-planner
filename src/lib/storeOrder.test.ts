import { describe, expect, it } from 'vitest'

import { orderText, searchTerm, searchUrl } from './storeOrder'

describe('S-kaupat-haku', () => {
  it('jättää määrän ja tarkennukset pois hakusanasta', () => {
    expect(searchTerm('jauheliha')).toBe('jauheliha')
    expect(searchTerm('2 l maitoa (laktoositon)')).toBe('maitoa')
    expect(searchTerm('tomaatti, kypsä')).toBe('tomaatti')
    expect(searchTerm('vessapaperi')).toBe('vessapaperi')
  })

  it('hakee aineksen nimellä, jolla sitä myydään', () => {
    expect(searchTerm('Valkosipulinkynsi')).toBe('valkosipuli')
  })

  it('koodaa ääkköset ja välit osoitteeseen', () => {
    expect(searchUrl('punainen linssi')).toBe('https://www.s-kaupat.fi/hakutulokset?queryString=punainen%20linssi')
    expect(searchUrl('öljy')).toBe('https://www.s-kaupat.fi/hakutulokset?queryString=%C3%B6ljy')
  })

  it('kirjoittaa jokaisen ostoksen alle hakulinkin', () => {
    expect(
      orderText([
        { keys: ['a'], name: 'maito', amount: '1,5 l' },
        { keys: ['b'], name: 'kahvi', amount: '' },
      ]),
    ).toBe(
      'maito: 1,5 l\nhttps://www.s-kaupat.fi/hakutulokset?queryString=maito\n\n' +
        'kahvi\nhttps://www.s-kaupat.fi/hakutulokset?queryString=kahvi',
    )
  })
})
