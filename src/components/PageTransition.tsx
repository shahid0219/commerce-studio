import { useEffect, useState } from 'react'

type Direction = 'forward' | 'back' | 'none'

export function PageTransition({
  children,
  direction = 'forward',
}: {
  children: React.ReactNode
  direction?: Direction
}) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Use requestAnimationFrame for smooth enter/exit
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    if (prefersReducedMotion) {
      return
    }

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        setIsVisible(true)
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [prefersReducedMotion])

  const transitions = {
    enter: prefersReducedMotion
      ? 'opacity 150ms ease-out'
      : 'opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) translateY(0)',
    exit: prefersReducedMotion
      ? 'opacity 150ms ease-in'
      : 'opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) translateY(-20px)',
  }

  return (
    <div
      style={{
        transition: direction === 'forward' ? transitions.enter : transitions.exit,
        opacity: isVisible ? 1 : 0,
      }}
    >
      {children}
    </div>
  )
}