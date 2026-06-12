import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Container from '../ui/Container'
import Button from '../ui/Button'
import { navigation } from '../../data/navigation'
import { hotelInfo } from '../../data/hotelInfo'
import { useScrollSpy } from '../../hooks/useScrollSpy'

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const activeId = useScrollSpy(navigation.map((item) => item.href.replace('#', '')))

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 40)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const solid = isScrolled || isMenuOpen

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid ? 'bg-stone-50/95 shadow-sm backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <Container className="flex items-center justify-between py-4">
        <a href="#hero" className="flex flex-col leading-none">
          <span className={`font-display text-xl tracking-wide ${solid ? 'text-pine-800' : 'text-stone-50'}`}>
            {hotelInfo.name}
          </span>
          <span
            className={`mt-1 text-[0.65rem] uppercase tracking-[0.3em] ${
              solid ? 'text-ink-500' : 'text-stone-200'
            }`}
          >
            Est. {hotelInfo.founded}
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => {
            const id = item.href.replace('#', '')
            const active = activeId === id
            return (
              <a
                key={item.href}
                href={item.href}
                className={`text-sm font-medium uppercase tracking-[0.15em] transition-colors ${
                  active
                    ? 'text-brass-500'
                    : solid
                      ? 'text-ink-700 hover:text-brass-500'
                      : 'text-stone-100 hover:text-brass-300'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="hidden lg:block">
          <Button as="a" href="#reservas" variant="primary" className="px-5 py-2.5 text-xs">
            Reservar
          </Button>
        </div>

        <button
          type="button"
          className={`lg:hidden ${solid ? 'text-ink-900' : 'text-stone-50'}`}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </Container>

      {isMenuOpen && (
        <div className="border-t border-stone-200 bg-stone-50 lg:hidden">
          <Container className="flex flex-col gap-4 py-6">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="font-display text-2xl text-ink-900"
              >
                {item.label}
              </a>
            ))}
            <Button
              as="a"
              href="#reservas"
              variant="primary"
              onClick={() => setIsMenuOpen(false)}
              className="mt-2 w-full"
            >
              Reservar
            </Button>
          </Container>
        </div>
      )}
    </header>
  )
}

export default Navbar
