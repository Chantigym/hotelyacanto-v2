import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > window.innerHeight * 0.8)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Volver al inicio"
      data-cursor-hover
      className={`fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center border border-pine-700/25 bg-stone-50/90 text-pine-800 shadow-lg shadow-ink-900/5 backdrop-blur transition-all duration-500 ease-out hover:border-ember-500 hover:text-ember-500 md:bottom-10 md:right-10 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowUp size={18} strokeWidth={1.5} />
    </button>
  )
}

export default BackToTop
