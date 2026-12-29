import { useEffect, useState } from 'react'

import { useMealGoal } from '../lib/useMealGoal'

const inRange = (text: string, min: number, max: number) => {
  const n = Number(text.replace(',', '.'))
  return text.trim() !== '' && n >= min && n <= max ? Math.round(n) : null
}

/** Oma päivällistavoite, josta lasketaan annoskoko jokaiselle ruoalle. */
export const MealGoalCard = () => {
  const { goal, isReady, error, setGoal } = useMealGoal()
  const [protein, setProtein] = useState('')
  const [kcal, setKcal] = useState('')

  useEffect(() => {
    setProtein(goal ? String(goal.protein) : '')
    setKcal(goal ? String(goal.kcal) : '')
  }, [goal])

  const p = inRange(protein, 5, 150)
  const k = inRange(kcal, 100, 2500)
  const isChanged = p !== (goal?.protein ?? null) || k !== (goal?.kcal ?? null)

  return (
    <fieldset className="card">
      <legend>Oma annos</legend>
      <p className="muted small">
        Kun annat oman päivällisen tavoitteesi, näet jokaisesta ruoasta, paljonko sinun kannattaa ottaa. Tavoite näkyy vain
        sinulle, eikä se muuta perheen listaa. Jos syöt usein yli yhden annoksen, nosta kauppalistan ruokailijamäärää.
      </p>
      <form
        className="form"
        onSubmit={e => {
          e.preventDefault()
          if (p !== null && k !== null) setGoal({ protein: p, kcal: k })
        }}
      >
        <div className="row">
          <label>
            Proteiini, g
            <input id="goal-protein" inputMode="numeric" value={protein} onChange={e => setProtein(e.target.value)} disabled={!isReady} placeholder="esim. 40" />
          </label>
          <label>
            Energia, kcal
            <input id="goal-kcal" inputMode="numeric" value={kcal} onChange={e => setKcal(e.target.value)} disabled={!isReady} placeholder="esim. 650" />
          </label>
        </div>
        <div className="actions">
          <button type="submit" className="primary" disabled={!isReady || p === null || k === null || !isChanged}>
            Tallenna tavoite
          </button>
          {goal && (
            <button type="button" onClick={() => setGoal(null)}>
              Poista tavoite
            </button>
          )}
        </div>
      </form>
      {error && <p className="notice">{error}</p>}
      <p className="muted small">Ravintoarvot ovat arvioita aineslistoista, eivät pakkaustietoja.</p>
    </fieldset>
  )
}
