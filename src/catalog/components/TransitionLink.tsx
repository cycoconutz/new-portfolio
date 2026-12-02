import type { MouseEvent, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useTransition } from '../transitions/transition-context'
import type { TransitionOptions } from '../transitions/transition-context'
import { preloadDestination } from '../transitions/preload'

interface TransitionLinkProps {
  to: string
  transition: Omit<TransitionOptions, 'origin'>
  className?: string
  /** Sets a theme token scope on the link itself, for previews of each Work. */
  dataTheme?: string
  children: ReactNode
}

export function TransitionLink({ to, transition, className, dataTheme, children }: TransitionLinkProps) {
  const { transitionTo } = useTransition()

  const preload = () => preloadDestination(to, transition.theme)

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.defaultPrevented) return
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }
    event.preventDefault()
    preload()
    transitionTo(to, { ...transition, origin: { x: event.clientX, y: event.clientY } })
  }

  return (
    <Link
      to={to}
      className={className}
      data-theme={dataTheme}
      onClick={handleClick}
      onPointerEnter={preload}
      onFocus={preload}
      onTouchStart={preload}
    >
      {children}
    </Link>
  )
}
