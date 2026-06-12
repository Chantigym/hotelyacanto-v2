import { useState } from 'react'
import { Expand } from 'lucide-react'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../ui/ScrollReveal'
import Lightbox from '../gallery/Lightbox'
import { galleryImages } from '../../data/gallery'

const SIZE_CLASSES = {
  large: 'md:col-span-2 md:row-span-2',
  tall: 'md:row-span-2',
  normal: '',
}

function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null)

  return (
    <section id="galeria" className="scroll-mt-24 bg-stone-50 py-24 md:py-32">
      <Container className="flex flex-col gap-16">
        <SectionHeading kicker="04 — Galería" title="Una mirada al refugio" align="center" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:auto-rows-[14rem]">
          {galleryImages.map((image, index) => (
            <ScrollReveal
              key={image.id}
              className={`h-48 md:h-auto ${SIZE_CLASSES[image.size]}`}
              delay={(index % 4) * 80}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group relative block h-full w-full overflow-hidden"
              >
                <img
                  src={image.url}
                  alt={image.alt}
                  className="h-full w-full object-cover grayscale transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/70 via-ink-900/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute left-4 top-4 font-display text-sm text-stone-50 opacity-0 transition-opacity delay-100 duration-500 group-hover:opacity-100">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="absolute right-4 top-4 flex h-9 w-9 -translate-y-2 items-center justify-center border border-stone-50/60 text-stone-50 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <Expand size={15} strokeWidth={1.5} />
                </span>
                <span className="absolute inset-x-4 bottom-4 translate-y-2 text-left text-xs uppercase tracking-[0.2em] text-stone-100 opacity-0 transition-all delay-100 duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {image.alt}
                </span>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </Container>

      {activeIndex !== null && (
        <Lightbox
          images={galleryImages}
          currentIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onNext={() => setActiveIndex((current) => (current + 1) % galleryImages.length)}
          onPrev={() => setActiveIndex((current) => (current - 1 + galleryImages.length) % galleryImages.length)}
        />
      )}
    </section>
  )
}

export default Gallery
