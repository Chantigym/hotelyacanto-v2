import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { Mail, MapPin, Navigation, Phone } from 'lucide-react'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../ui/ScrollReveal'
import { hotelInfo } from '../../data/hotelInfo'

const markerIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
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
              <MapPin size={20} className="mt-0.5 shrink-0 text-brass-500" />
              {hotelInfo.address}
            </li>
            <li className="flex items-center gap-3">
              <Phone size={20} className="shrink-0 text-brass-500" />
              <a href={`tel:${hotelInfo.phoneHref}`} className="hover:text-ember-500">
                {hotelInfo.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={20} className="shrink-0 text-brass-500" />
              <a href={`mailto:${hotelInfo.email}`} className="hover:text-ember-500">
                {hotelInfo.email}
              </a>
            </li>
          </ul>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-2 border border-pine-700 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.2em] text-pine-800 transition-colors duration-300 hover:bg-pine-700 hover:text-stone-50"
          >
            <Navigation size={16} /> Cómo llegar
          </a>
        </div>

        <ScrollReveal>
          <div className="h-[420px] w-full border border-pine-200 md:h-[480px]">
            <MapContainer center={[lat, lng]} zoom={13} scrollWheelZoom={false} className="h-full w-full">
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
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
