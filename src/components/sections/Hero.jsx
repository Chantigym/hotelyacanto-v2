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
        className="absolute inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO_IMAGE})`, transform: `translateY(${offset}px) scale(1.1)` }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-900/85 via-ink-900/30 to-ink-900/50" />

      <Container className="relative z-10 pt-24">
        <span className="font-sans text-xs font-semibold uppercase tracking-[0.4em] text-brass-300">
          Yacanto · Valle de Calamuchita · Córdoba
        </span>
        <h1 className="mt-6 max-w-3xl font-display text-5xl font-light leading-[1.1] text-stone-50 md:text-7xl">
          {hotelInfo.tagline}
        </h1>
        <p className="mt-6 max-w-xl text-base text-stone-100/90 md:text-lg">
          {hotelInfo.name} recibe huéspedes desde {hotelInfo.founded}, entre pinares, golf y la calma de las Sierras
          Grandes.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button as="a" href="#reservas" variant="primary">
            Reservar ahora
          </Button>
          <Button as="a" href="#sobre-nosotros" variant="light">
            Descubrir el hotel
          </Button>
        </div>
      </Container>

      <div className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-stone-100/70">
        <div className="flex flex-col items-center gap-2">
          <span className="text-[0.65rem] uppercase tracking-[0.3em]">Desplazar</span>
          <span className="h-10 w-px animate-pulse bg-stone-100/70" />
        </div>
      </div>
    </section>
  )
}

export default Hero
