import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

import type { MealGoal } from './nutrition'

/**
 * Oma päivällistavoite on henkilökohtainen, joten sitä ei tallenneta perheen yhteiseen
 * listaan: artifaktina se on polussa `data/users/<id>/goal`, jota muut eivät näe, ja
 * muualla selaimen muistissa.
 */
const KEY = 'ruokalista:goal'

type Store = {
  goal: MealGoal | null
  /** Tosi, kun tallennettu tavoite on luettu; sitä ennen tavoitetta ei saa muuttaa. */
  isReady: boolean
  error: string | null
  setGoal: (goal: MealGoal | null) => void
}

export const parseGoal = (raw: unknown): MealGoal | null => {
  const { protein, kcal } = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>
  return typeof protein === 'number' && typeof kcal === 'number' && protein > 0 && kcal > 0 ? { protein, kcal } : null
}

const loadLocal = (): MealGoal | null => {
  try {
    return parseGoal(JSON.parse(localStorage.getItem(KEY) ?? 'null'))
  } catch {
    return null
  }
}

export const MealGoalContext = createContext<Store>({ goal: null, isReady: false, error: null, setGoal: () => undefined })
export const useMealGoal = () => useContext(MealGoalContext)

export const useMealGoalStore = (): Store => {
  const [goal, setState] = useState<MealGoal | null>(() => (window.claude ? null : loadLocal()))
  const [isReady, setReady] = useState(!window.claude)
  const [error, setError] = useState<string | null>(null)
  const ref = useRef<ClaudeDocRef | null>(null)
  const queue = useRef<Promise<void>>(Promise.resolve())

  useEffect(() => {
    const claude = window.claude
    if (!claude) return
    let isActive = true
    let unsubscribe: ClaudeUnsubscribe | undefined
    const fail = () => {
      if (isActive) setError('Omaa tavoitetta ei saatu haettua. Lataa sivu uudelleen.')
    }
    const open = async () => {
      const [db, user] = await Promise.all([claude.use('db'), claude.use('user')])
      const id = await user?.id()
      if (!isActive) return
      if (!db || !id) return fail()
      ref.current = db.doc(`data/users/${id}/goal`)
      unsubscribe = ref.current.onSnapshot(snap => {
        setState(snap.exists ? parseGoal(snap.data()) : null)
        setReady(true)
        setError(null)
      }, fail)
    }
    open().catch(fail)
    return () => {
      isActive = false
      unsubscribe?.()
    }
  }, [])

  const setGoal = useCallback((next: MealGoal | null) => {
    setState(next)
    const doc = ref.current
    if (doc) {
      queue.current = queue.current
        .then(() => (next ? doc.set(next) : doc.delete()))
        .then(() => setError(null))
        .catch(() => setError('Oman tavoitteen tallennus epäonnistui. Tarkista verkkoyhteys.'))
      return
    }
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch {
      // Yksityinen selausikkuna: tavoite on voimassa istunnon ajan.
    }
  }, [])

  return { goal, isReady, error, setGoal }
}
