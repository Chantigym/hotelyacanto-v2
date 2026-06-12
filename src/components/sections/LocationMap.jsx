import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { Mail, MapPin, Navigation, Phone } from 'lucide-react'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../ui/ScrollReveal'
import Button from '../ui/Button'
import { hotelInfo } from '../../data/hotelInfo'

const markerIcon = L.divIcon({
  className: 'map-marker-wrapper',
  html: '<div class="map-marker"><span class="map-marker-ring"></span><span class="map-marker-pin"></span></div>',
  iconSize: [40, 40],
  iconAnchor: [20, 20],
  popupAnchor: [0, -24],
})

function LocationMap() {
  const { lat, lng } = hotelInfo.coordinates
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`

  return (
    <section id="ubicacion" className="scroll-mt-24 bg-stone-100 py-24 md:py-32">
      <Container className="grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div className="flex flex-col gap-8">
          <SectionHeading
            kicker="05 — Ubicación"
            title="En el corazón del Valle de Calamuchita"
            subtitle="A 125 km de la ciudad de Córdoba, rodeado de sierras, ríos y el aire de pinares que caracteriza a Yacanto."
          />
          <ul className="flex flex-col gap-4 text-sm text-ink-700">
            <li className="flex items-start gap-3">
              <MapPin size={20} strokeWidth={1.5} className="mt-0.5 shrink-0 text-brass-500" />
              {hotelInfo.address}
            </li>
            <li className="flex items-center gap-3">
              <Phone size={20} strokeWidth={1.5} className="shrink-0 text-brass-500" />
              <a href={`tel:${hotelInfo.phoneHref}`} className="transition-colors duration-300 hover:text-ember-500">
                {hotelInfo.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={20} strokeWidth={1.5} className="shrink-0 text-brass-500" />
              <a href={`mailto:${hotelInfo.email}`} className="transition-colors duration-300 hover:text-ember-500">
                {hotelInfo.email}
              </a>
            </li>
          </ul>
          <Button as="a" href={mapsUrl} target="_blank" rel="noreferrer" variant="secondary" className="w-fit">
            <Navigation size={16} strokeWidth={1.5} /> Cómo llegar
          </Button>
        </div>

        <ScrollReveal>
          <div className="relative h-[420px] w-full border border-pine-200 md:h-[480px]">
            <span className="pointer-events-none absolute -left-3 -top-3 z-10 hidden h-8 w-8 border-l border-t border-brass-400 md:block" />
            <span className="pointer-events-none absolute -bottom-3 -right-3 z-10 hidden h-8 w-8 border-b border-r border-brass-400 md:block" />
            <MapContainer
              center={[lat, lng]}
              zoom={15}
              scrollWheelZoom={false}
              className="h-full w-full grayscale-[20%] contrast-[1.05]"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
              />
              <Marker position={[lat, lng]} icon={markerIcon}>
                <Popup>{hotelInfo.name}</Popup>
              </Marker>
            </MapContainer>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  )
}

export default LocationMap
