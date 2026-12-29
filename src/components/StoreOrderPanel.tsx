import { useState } from 'react'

import { orderText, searchUrl } from '../lib/storeOrder'
import type { OrderRow } from '../lib/storeOrder'
import { Modal } from './common'

/** Ohjattu tilaus: jokaiselle ostokselle S-kauppojen haku ja merkintä, kun tuote on korissa. */
export const StoreOrderPanel = ({
  rows,
  pantry,
  isDone,
  onToggle,
  onShare,
  shareLabel,
  onClose,
}: {
  rows: OrderRow[]
  /** Perustarvikkeet, jotka tilataan vain, jos ne ovat lopussa. */
  pantry: OrderRow[]
  isDone: (keys: string[]) => boolean
  onToggle: (keys: string[]) => void
  onShare: (text: string) => void
  shareLabel: string
  onClose: () => void
}) => {
  /** Viimeksi haettu rivi: sen "Korissa"-painike korostetaan, kun kaupasta palataan. */
  const [current, setCurrent] = useState<string | null>(null)
  const open = rows.filter(r => !isDone(r.keys))

  const list = (items: OrderRow[]) => (
    <ul className="shopping">
      {items.map(row => {
        const id = row.keys.join('|')
        const done = isDone(row.keys)
        return (
          <li key={id} className={done ? 'is-checked' : undefined}>
            <span className="order-what">
              <span className="item-name">{row.name}</span>
              {row.amount && <span className="item-amount"> {row.amount}</span>}
            </span>
            <span className="order-actions">
              {!done && (
                // Sama kohdeikkuna joka haulle, jotta välilehtiä ei kerry joka tuotteesta.
                <a className="button" href={searchUrl(row.name)} target="s-kaupat" onClick={() => setCurrent(id)} aria-label={`Hae ${row.name} S-kaupoista`}>
                  Hae
                </a>
              )}
              <button className={current === id && !done ? 'primary' : undefined} onClick={() => onToggle(row.keys)}>
                {done ? 'Palauta' : 'Korissa'}
              </button>
            </span>
          </li>
        )
      })}
    </ul>
  )

  return (
    <Modal title="Tilaa S-kaupoista" onClose={onClose}>
      <p className="muted small">
        Hae avaa tuotteen S-kaupat-verkkokaupassa. Lisää se siellä ostoskoriin, palaa tähän ja paina Korissa.
        Kirjaudu S-kauppoihin ja valitse kauppa ennen aloitusta.
      </p>
      <p className="lede">{open.length > 0 ? `${open.length} / ${rows.length} vielä hakematta` : 'Kaikki on korissa. Viimeistele tilaus S-kaupoissa.'}</p>
      {open.length > 0 && (
        <div className="actions">
          <button onClick={() => onShare(orderText(open))}>{shareLabel}</button>
        </div>
      )}
      {list(rows)}
      {pantry.length > 0 && (
        <>
          <h3>Tarkista kaapista</h3>
          {list(pantry)}
        </>
      )}
    </Modal>
  )
}
