import { useEffect, useState } from 'react'

/**
 * Navegación "peekaboo":
 * - visible al inicio de la página
 * - se oculta al bajar, reaparece al subir
 * - reaparece al acercar el mouse al borde superior
 */
export default function usePeekaboo(active) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (!active) {
      setVisible(true)
      return
    }

    let lastY = window.scrollY
    let ticking = false

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        if (y < 40) setVisible(true)
        else if (y > lastY + 6) setVisible(false)
        else if (y < lastY - 6) setVisible(true)
        lastY = y
        ticking = false
      })
    }

    const onMouseMove = (e) => {
      if (e.clientY < 56) setVisible(true)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [active])

  return [visible, setVisible]
}
