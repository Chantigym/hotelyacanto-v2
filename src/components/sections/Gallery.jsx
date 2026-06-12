import { useState } from 'react'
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
                className="block h-full w-full overflow-hidden"
              >
                <img
                  src={image.url}
                  alt={image.alt}
                  className="h-full w-full object-cover grayscale transition-all duration-700 hover:scale-105 hover:grayscale-0"
                />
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
