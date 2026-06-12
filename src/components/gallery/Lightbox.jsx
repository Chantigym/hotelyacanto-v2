import { useEffect } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

function Lightbox({ images, currentIndex, onClose, onNext, onPrev }) {
  useEffect(() => {
    function handleKey(event) {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onNext()
      if (event.key === 'ArrowLeft') onPrev()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [onClose, onNext, onPrev])

  const image = images[currentIndex]

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-900/90 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-6 top-6 text-stone-100 transition-colors hover:text-brass-400"
        aria-label="Cerrar"
      >
        <X size={32} />
      </button>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          onPrev()
        }}
        className="absolute left-4 text-stone-100 transition-colors hover:text-brass-400 md:left-8"
        aria-label="Imagen anterior"
      >
        <ChevronLeft size={36} />
      </button>

      <img
        src={image.url}
        alt={image.alt}
        className="max-h-[85vh] max-w-[90vw] object-contain"
        onClick={(event) => event.stopPropagation()}
      />

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          onNext()
        }}
        className="absolute right-4 text-stone-100 transition-colors hover:text-brass-400 md:right-8"
        aria-label="Imagen siguiente"
      >
        <ChevronRight size={36} />
      </button>
    </div>
  )
}

export default Lightbox
