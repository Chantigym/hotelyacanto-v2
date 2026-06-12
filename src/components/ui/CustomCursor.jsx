import { useEffect, useRef } from 'react'

const INTERACTIVE_SELECTOR = 'a, button, input, textarea, select, [data-cursor-hover], [role="button"]'

function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return

    const root = document.documentElement
    const dot = dotRef.current
    const ring = ringRef.current
    root.classList.add('has-custom-cursor')

    const handleMove = (event) => {
      const { clientX, clientY } = event
      dot.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`
      ring.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`
      dot.classList.remove('cursor-hidden')
      ring.classList.remove('cursor-hidden')
    }

    const handleOver = (event) => {
      const isInteractive = event.target.closest(INTERACTIVE_SELECTOR)
      ring.classList.toggle('is-active', Boolean(isInteractive))
    }

    const handleLeave = () => {
      dot.classList.add('cursor-hidden')
      ring.classList.add('cursor-hidden')
    }

    window.addEventListener('mousemove', handleMove)
    window.addEventListener('mouseover', handleOver)
    document.addEventListener('mouseleave', handleLeave)

    return () => {
      root.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mouseover', handleOver)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot cursor-hidden" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring cursor-hidden" aria-hidden="true" />
    </>
  )
}

export default CustomCursor
