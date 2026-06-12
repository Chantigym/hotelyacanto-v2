import { ArrowUpRight } from 'lucide-react'
import { useReservations } from '../../hooks/useReservations'
import { formatCurrency } from '../../utils/formatters'
import Button from '../ui/Button'

function RoomCard({ room }) {
  const { setPreselectedRoomType } = useReservations()

  const handleRequest = () => {
    setPreselectedRoomType(room.slug)
    document.getElementById('reservas')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div
      className={`group flex flex-col border border-pine-100 bg-stone-50 transition-colors duration-500 hover:border-brass-300 ${
        room.featured ? 'md:col-span-2 lg:flex-row' : ''
      }`}
    >
      <div className={`relative overflow-hidden ${room.featured ? 'lg:w-1/2' : ''}`}>
        <img
          src={room.image}
          alt={room.name}
          className={`h-72 w-full object-cover grayscale transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0 ${
            room.featured ? 'lg:h-full' : ''
          }`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="absolute bottom-4 right-4 flex h-10 w-10 -translate-y-2 items-center justify-center border border-stone-50/60 text-stone-50 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={18} strokeWidth={1.5} />
        </div>
        {room.featured && (
          <span className="absolute left-4 top-4 flex items-center gap-2 border border-brass-300/70 bg-pine-900/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-brass-300 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rotate-45 bg-brass-300" />
            Recomendación
          </span>
        )}
      </div>
      <div className="relative flex flex-1 flex-col gap-4 p-8">
        <span className="absolute left-0 top-0 h-px w-0 bg-brass-400 transition-all duration-700 ease-out group-hover:w-full" />
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-2xl text-ink-900 transition-colors duration-300 group-hover:text-pine-700">
            {room.name}
          </h3>
          <div className="text-right">
            <span className="font-display text-2xl text-pine-800">
              {formatCurrency(room.pricePerNight, room.currency)}
            </span>
            <span className="block text-xs uppercase tracking-widest text-ink-500">por noche</span>
          </div>
        </div>
        <p className="text-sm text-ink-500">
          {room.size} m² · {room.capacity} huéspedes · {room.beds}
        </p>
        <p className="text-sm leading-relaxed text-ink-700">{room.description}</p>
        <ul className="flex flex-wrap gap-x-3 gap-y-2 text-xs uppercase tracking-wider text-pine-700">
          {room.amenities.map((amenity) => (
            <li
              key={amenity}
              className="border border-pine-200 px-3 py-1 transition-colors duration-300 hover:border-brass-400 hover:text-brass-600"
            >
              {amenity}
            </li>
          ))}
        </ul>
        <Button variant="secondary" onClick={handleRequest} className="mt-auto self-start">
          Solicitar reserva
        </Button>
      </div>
    </div>
  )
}

export default RoomCard
