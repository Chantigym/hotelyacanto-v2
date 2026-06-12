import { useEffect, useState } from 'react'
import Container from '../ui/Container'
import Button from '../ui/Button'
import { hotelInfo } from '../../data/hotelInfo'

const HERO_IMAGE = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2400&auto=format&fit=crop'

function Hero() {
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    function handleScroll() {
      setOffset(window.scrollY * 0.35)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section id="hero" className="relative flex h-screen min-h-[640px] items-center overflow-hidden">
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO_IMAGE})`, transform: `translateY(${offset}px) scale(1.1)` }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-900/85 via-ink-900/30 to-ink-900/50" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-900/40 via-transparent to-ink-900/20" />

      {/* Marco decorativo: esquinas finas en brass, composición editorial */}
      <div className="pointer-events-none absolute inset-6 z-10 hidden border border-stone-50/15 md:inset-10 md:block" />
      <span className="pointer-events-none absolute left-6 top-6 z-10 hidden h-10 w-10 border-l border-t border-brass-300/70 md:left-10 md:top-10 md:block" />
      <span className="pointer-events-none absolute bottom-6 right-6 z-10 hidden h-10 w-10 border-b border-r border-brass-300/70 md:bottom-10 md:right-10 md:block" />

      <Container className="relative z-10 pt-24">
        <span className="block animate-fade-up font-sans text-xs font-semibold uppercase tracking-[0.4em] text-brass-300 opacity-0 [animation-delay:0.1s]">
          Yacanto · Valle de Calamuchita · Córdoba
        </span>
        <h1 className="mt-6 max-w-3xl font-display text-5xl font-light leading-[1.1] text-stone-50 md:text-7xl">
          <span className="block animate-fade-up opacity-0 [animation-delay:0.25s]">{hotelInfo.tagline}</span>
        </h1>
        <p className="mt-6 max-w-xl animate-fade-up text-base text-stone-100/90 opacity-0 [animation-delay:0.4s] md:text-lg">
          {hotelInfo.name} recibe huéspedes desde {hotelInfo.founded}, entre pinares, golf y la calma de las Sierras
          Grandes.
        </p>
        <div className="mt-10 flex animate-fade-up flex-wrap gap-4 opacity-0 [animation-delay:0.55s]">
          <Button as="a" href="#reservas" variant="primary">
            Reservar ahora
          </Button>
          <Button as="a" href="#habitaciones" variant="light">
            Descubrir el hotel
          </Button>
        </div>
      </Container>

      {/* Sello de herencia: insignia rotativa "Est. 1917" */}
      <div className="absolute bottom-12 right-8 z-10 hidden h-28 w-28 animate-fade-up items-center justify-center opacity-0 [animation-delay:0.7s] md:right-14 md:flex lg:h-32 lg:w-32">
        <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-spin-slow text-stone-50/45" aria-hidden="true">
          <defs>
            <path id="hero-seal-path" d="M100,100 m-85,0 a85,85 0 1,1 170,0 a85,85 0 1,1 -170,0" />
          </defs>
          <text fill="currentColor" fontSize="10.5" letterSpacing="3" className="font-sans uppercase">
            <textPath href="#hero-seal-path">Hotel Yacanto · Est. 1917 · Valle de Calamuchita ·</textPath>
          </text>
        </svg>
        <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full border border-brass-300/60 text-center lg:h-[4.75rem] lg:w-[4.75rem]">
          <span className="font-serif text-lg italic text-stone-50 lg:text-xl">1917</span>
          <span className="text-[0.55rem] uppercase tracking-[0.25em] text-stone-50/70">Origen</span>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 animate-fade-up text-stone-100/70 opacity-0 [animation-delay:0.85s]">
        <div className="flex flex-col items-center gap-2">
          <span className="text-[0.65rem] uppercase tracking-[0.3em]">Desplazar</span>
          <span className="relative h-10 w-px overflow-hidden bg-stone-100/25">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-bounce bg-stone-100" />
          </span>
        </div>
      </div>
    </section>
  )
}

export default Hero
