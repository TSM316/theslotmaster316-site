import { useEffect, useState } from 'react'
import { getSundayCountdown, type CountdownState } from '../lib/countdown'

export function useSundayCountdown(): CountdownState {
  const [state, setState] = useState<CountdownState>(() => getSundayCountdown())

  useEffect(() => {
    const tick = () => setState(getSundayCountdown())
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])

  return state
}
