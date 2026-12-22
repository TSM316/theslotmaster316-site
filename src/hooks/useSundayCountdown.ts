import { useLayoutEffect, useState } from 'react'
import { getSundayCountdown, type CountdownState } from '../lib/countdown'

export function useSundayCountdown(): CountdownState | null {
  const [state, setState] = useState<CountdownState | null>(null)

  // Replace the static placeholders before painting the interactive timer.
  useLayoutEffect(() => {
    const tick = () => setState(getSundayCountdown())
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])

  return state
}
