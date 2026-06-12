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
      className={`group flex flex-col border border-pine-100 bg-stone-50 ${
        room.featured ? 'md:col-span-2 lg:flex-row' : ''
      }`}
    >
      <div className={`overflow-hidden ${room.featured ? 'lg:w-1/2' : ''}`}>
        <img
          src={room.image}
          alt={room.name}
          className={`h-72 w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0 ${
            room.featured ? 'lg:h-full' : ''
          }`}
        />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-8">
        {room.featured && (
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-brass-500">
            Nuestra recomendación
          </span>
        )}
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-2xl text-ink-900">{room.name}</h3>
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
            <li key={amenity} className="border border-pine-200 px-3 py-1">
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
