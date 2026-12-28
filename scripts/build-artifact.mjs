// Kokoaa `vite build` -käännöksen yhdeksi HTML-tiedostoksi claude.ai-artifaktia varten:
// tyylit ja skripti upotetaan sivuun, koska artifakti julkaistaan yhtenä tiedostona.
// Käyttö: npm run build:artifact → dist-artifact/ruokalista.html
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const assets = join('dist', 'assets')
const files = readdirSync(assets)
const js = files.filter(f => f.endsWith('.js'))
const css = files.filter(f => f.endsWith('.css'))

if (js.length !== 1 || css.length !== 1) {
  // Useampi skriptitiedosto tarkoittaa erikseen ladattavaa osaa (esim. Firebase), jota
  // yksi upotettu sivu ei voi ladata.
  throw new Error(`Odotettiin yksi .js ja yksi .css, löytyi: ${files.join(', ')}`)
}

const script = readFileSync(join(assets, js[0]), 'utf8')
const style = readFileSync(join(assets, css[0]), 'utf8')
if (script.includes('</script')) throw new Error('Skriptissä on </script-merkkijono, jota ei voi upottaa sellaisenaan.')

const fonts =
  'https://fonts.googleapis.com/css2?family=Raleway:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap'
const search =
  'Perheen viikon ruokalista: valitse tai arvo päivälliset, suunnittele viikko Clauden kanssa ja saa kauppalista valmiiksi. ' +
  'Reseptipoolissa on kotiruokia, ja jokaisesta näkyy arvio annoksen proteiinista ja kaloreista. ' +
  'Omalla päivällistavoitteella näet sinulle sopivan annoskoon. Muita nimiä: food planner, ateriasuunnittelija, meal planner.'
const page = `<!DOCTYPE html>
<html lang="fi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Perheen ruokalista</title>
<meta name="claude:search" content="${search}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="${fonts}" rel="stylesheet">
<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}${style}</style>
</head>
<body>
<div id="root"></div>
<script type="module">${script}</script>
</body>
</html>
`

mkdirSync('dist-artifact', { recursive: true })
writeFileSync(join('dist-artifact', 'ruokalista.html'), page)
console.log(`dist-artifact/ruokalista.html (${Math.round(page.length / 1024)} kt)`)
