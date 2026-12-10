import { useEffect, useRef, useState } from 'react'

// Hace que un número "cuente" suavemente hasta el nuevo valor.
export function useAnimatedNumber(value, duration = 500) {
  const [display, setDisplay] = useState(value)
  const from = useRef(value)

  useEffect(() => {
    const start = performance.now()
    const desde = from.current
    let frame
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3) // ease-out
      const actual = desde + (value - desde) * eased
      setDisplay(actual)
      from.current = actual
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value, duration])

  return display
}
