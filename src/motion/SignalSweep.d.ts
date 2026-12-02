import type { MouseEvent as ReactMouseEvent, ReactNode } from 'react'

export type SweepPhase = 'idle' | 'cover' | 'reveal'

export function useSignalSweep(): {
  sweep: (event?: ReactMouseEvent<Element>, to?: string) => void
  phase: SweepPhase
}

export function SignalSweepProvider(props: { children: ReactNode }): ReactNode
