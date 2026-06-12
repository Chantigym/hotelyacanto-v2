import { Mail, MapPin, Phone } from 'lucide-react'
import Container from '../ui/Container'
import { hotelInfo } from '../../data/hotelInfo'
import { navigation } from '../../data/navigation'

function Footer() {
  return (
    <footer id="contacto" className="relative scroll-mt-24 bg-pine-900 text-stone-200">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-brass-400/50 to-transparent" />

      <Container className="grid gap-12 py-16 md:grid-cols-3">
        <div>
          <span className="font-display text-2xl text-stone-50">{hotelInfo.name}</span>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone-300">{hotelInfo.tagline}</p>
          <div className="mt-6 flex gap-6 text-xs font-semibold uppercase tracking-[0.2em]">
            <a
              href={hotelInfo.social.instagram}
              className="text-stone-300 transition-colors duration-300 hover:text-brass-400"
            >
              Instagram
            </a>
            <a
              href={hotelInfo.social.facebook}
              className="text-stone-300 transition-colors duration-300 hover:text-brass-400"
            >
              Facebook
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.3em] text-brass-400">Navegación</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors duration-300 hover:text-brass-300">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.3em] text-brass-400">Contacto</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-brass-400" />
              {hotelInfo.address}
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} strokeWidth={1.5} className="shrink-0 text-brass-400" />
              <a href={`tel:${hotelInfo.phoneHref}`} className="transition-colors duration-300 hover:text-brass-300">
                {hotelInfo.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} strokeWidth={1.5} className="shrink-0 text-brass-400" />
              <a href={`mailto:${hotelInfo.email}`} className="transition-colors duration-300 hover:text-brass-300">
                {hotelInfo.email}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-pine-700/60">
        <Container className="flex flex-col gap-2 py-6 text-xs text-stone-400 md:flex-row md:items-center md:justify-between">
          <span>
            © {new Date().getFullYear()} {hotelInfo.name}. Todos los derechos reservados.
          </span>
          <span>Un refugio de montaña desde {hotelInfo.founded}.</span>
        </Container>
      </div>
    </footer>
  )
}

export default Footer
