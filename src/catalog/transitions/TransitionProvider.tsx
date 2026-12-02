import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { Curtain } from './Curtain'
import { TransitionContext } from './transition-context'
import type { Phase, TransitionOptions } from './transition-context'
import type { WipeId } from './wipes'

// Every wipe's CSS (stagger and pattern included) finishes just inside these.
// Keep them in step with the curtain animations in index.css.
const COVER_MS = 400
const REVEAL_MS = 500

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function TransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const [phase, setPhase] = useState<Phase>('idle')
  const [wipe, setWipe] = useState<WipeId>('bloom')
  const [theme, setTheme] = useState('hub')
  const [origin, setOrigin] = useState<{ x: number; y: number } | null>(null)
  const covering = useRef(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const transitionTo = useCallback(
    (to: string, options: TransitionOptions) => {
      // Clicks are ignored only while covering. During the reveal, a new
      // click cancels the pending finish and starts the next wipe.
      if (covering.current) return
      window.clearTimeout(timer.current)
      if (prefersReducedMotion()) {
        setPhase('idle')
        navigate(to)
        return
      }
      covering.current = true
      setWipe(options.wipe)
      setTheme(options.theme)
      setOrigin(options.origin ?? null)
      setPhase('cover')
      timer.current = window.setTimeout(() => {
        covering.current = false
        navigate(to)
        setPhase('reveal')
        timer.current = window.setTimeout(() => setPhase('idle'), REVEAL_MS)
      }, COVER_MS)
    },
    [navigate],
  )

  const value = useMemo(() => ({ phase, transitionTo }), [phase, transitionTo])

  return (
    <TransitionContext.Provider value={value}>
      {children}
      <Curtain phase={phase} wipe={wipe} theme={theme} origin={origin} />
    </TransitionContext.Provider>
  )
}
