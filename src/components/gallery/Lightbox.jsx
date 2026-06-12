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
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-900/92 p-4 animate-fade-in backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Imagen ${currentIndex + 1} de ${images.length}: ${image.alt}`}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center border border-stone-50/20 text-stone-100 transition-colors duration-300 hover:border-brass-400 hover:text-brass-400 md:right-8 md:top-8"
        aria-label="Cerrar"
        data-cursor-hover
      >
        <X size={22} strokeWidth={1.5} />
      </button>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          onPrev()
        }}
        className="absolute left-2 flex h-11 w-11 items-center justify-center text-stone-100 transition-colors duration-300 hover:text-brass-400 md:left-6"
        aria-label="Imagen anterior"
        data-cursor-hover
      >
        <ChevronLeft size={32} strokeWidth={1.5} />
      </button>

      <figure
        key={image.id}
        className="flex max-h-[85vh] max-w-[90vw] animate-fade-up flex-col items-center gap-4 opacity-0 [animation-duration:0.4s]"
        onClick={(event) => event.stopPropagation()}
      >
        <img src={image.url} alt={image.alt} className="max-h-[75vh] max-w-[90vw] object-contain" />
        <figcaption className="flex items-center gap-4 text-center">
          <span className="font-display text-sm tracking-[0.2em] text-brass-300">
            {String(currentIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
          </span>
          <span className="hidden h-px w-10 bg-stone-50/20 md:block" />
          <span className="hidden text-xs uppercase tracking-[0.25em] text-stone-100/70 md:block">{image.alt}</span>
        </figcaption>
      </figure>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          onNext()
        }}
        className="absolute right-2 flex h-11 w-11 items-center justify-center text-stone-100 transition-colors duration-300 hover:text-brass-400 md:right-6"
        aria-label="Imagen siguiente"
        data-cursor-hover
      >
        <ChevronRight size={32} strokeWidth={1.5} />
      </button>
    </div>
  )
}

export default Lightbox
