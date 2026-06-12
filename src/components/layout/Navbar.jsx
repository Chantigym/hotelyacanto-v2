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

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  const solid = isScrolled || isMenuOpen

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid ? 'bg-stone-50/95 shadow-sm backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <Container className="flex items-center justify-between py-4">
        <a href="#hero" className="group flex flex-col leading-none">
          <span
            className={`font-display text-xl tracking-wide transition-colors duration-300 group-hover:text-ember-500 ${
              solid ? 'text-pine-800' : 'text-stone-50'
            }`}
          >
            {hotelInfo.name}
          </span>
          <span
            className={`mt-1 text-[0.65rem] uppercase tracking-[0.3em] transition-colors duration-300 ${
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
                className={`group relative pb-1 text-sm font-medium uppercase tracking-[0.15em] transition-colors duration-300 ${
                  active
                    ? 'text-brass-500'
                    : solid
                      ? 'text-ink-700 hover:text-brass-500'
                      : 'text-stone-100 hover:text-brass-300'
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-brass-500 transition-transform duration-300 ease-out ${
                    active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                  aria-hidden="true"
                />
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
          className={`relative z-10 lg:hidden ${solid ? 'text-ink-900' : 'text-stone-50'}`}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isMenuOpen}
        >
          <span className="relative block h-7 w-7">
            <Menu
              size={28}
              strokeWidth={1.5}
              className={`absolute inset-0 transition-all duration-300 ${isMenuOpen ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'}`}
            />
            <X
              size={28}
              strokeWidth={1.5}
              className={`absolute inset-0 transition-all duration-300 ${isMenuOpen ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'}`}
            />
          </span>
        </button>
      </Container>

      {isMenuOpen && (
        <div className="border-t border-stone-200 bg-stone-50 lg:hidden">
          <Container className="flex flex-col gap-4 py-6">
            {navigation.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="animate-fade-up font-display text-2xl text-ink-900 opacity-0 transition-colors duration-300 hover:text-ember-500"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                {item.label}
              </a>
            ))}
            <Button
              as="a"
              href="#reservas"
              variant="primary"
              onClick={() => setIsMenuOpen(false)}
              className="mt-2 w-full animate-fade-up opacity-0"
              style={{ animationDelay: `${navigation.length * 60}ms` }}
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
