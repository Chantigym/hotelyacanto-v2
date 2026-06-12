import { useMemo, useState } from 'react'
import { formatDate, formatDateTime } from '../../utils/formatters'
import ReservationStatusBadge from '../reservations/ReservationStatusBadge'

const FILTERS = [
  { value: 'all', label: 'Todas' },
  { value: 'pending', label: 'Pendientes' },
  { value: 'confirmed', label: 'Confirmadas' },
  { value: 'cancelled', label: 'Canceladas' },
]

function ReservationsTable({ reservations, onUpdateStatus, onSelect }) {
  const [filter, setFilter] = useState('all')

  const filtered = useMemo(() => {
    const list = filter === 'all' ? reservations : reservations.filter((r) => r.status === filter)
    return [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }, [reservations, filter])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => setFilter(item.value)}
            className={`border px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 ${
              filter === item.value
                ? 'border-pine-800 bg-pine-800 text-stone-50'
                : 'border-pine-200 text-ink-700 hover:border-brass-400 hover:text-pine-800'
            }`}
            data-cursor-hover
          >
            {item.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="border border-dashed border-pine-200 p-12 text-center text-sm text-ink-500">
          No hay reservas en esta categoría.
        </p>
      ) : (
        <div className="overflow-x-auto border border-pine-200 bg-stone-50">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-pine-200 text-xs uppercase tracking-[0.2em] text-ink-500">
              <tr>
                <th className="px-4 py-3">Huésped</th>
                <th className="px-4 py-3">Fechas</th>
                <th className="px-4 py-3">Habitación</th>
                <th className="px-4 py-3">Huéspedes</th>
                <th className="px-4 py-3">Estado</th>
                <th className="px-4 py-3">Recibida</th>
                <th className="px-4 py-3">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((reservation) => (
                <tr
                  key={reservation.id}
                  className="border-b border-pine-100 transition-colors duration-200 last:border-0 hover:bg-stone-100"
                >
                  <td className="px-4 py-3 font-medium text-ink-900">{reservation.guest.fullName}</td>
                  <td className="px-4 py-3 text-ink-700">
                    {formatDate(reservation.checkIn)} → {formatDate(reservation.checkOut)}
                  </td>
                  <td className="px-4 py-3 text-ink-700">{reservation.roomName}</td>
                  <td className="px-4 py-3 text-ink-700">{reservation.guests}</td>
                  <td className="px-4 py-3">
                    <ReservationStatusBadge status={reservation.status} />
                  </td>
                  <td className="px-4 py-3 text-ink-500">{formatDateTime(reservation.createdAt)}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => onSelect(reservation)}
                        className="text-xs font-semibold uppercase tracking-wider text-pine-700 transition-colors duration-300 hover:text-ember-500"
                        data-cursor-hover
                      >
                        Ver
                      </button>
                      {reservation.status !== 'confirmed' && (
                        <button
                          type="button"
                          onClick={() => onUpdateStatus(reservation.id, 'confirmed')}
                          className="text-xs font-semibold uppercase tracking-wider text-pine-700 transition-colors duration-300 hover:text-ember-500"
                          data-cursor-hover
                        >
                          Confirmar
                        </button>
                      )}
                      {reservation.status !== 'cancelled' && (
                        <button
                          type="button"
                          onClick={() => onUpdateStatus(reservation.id, 'cancelled')}
                          className="text-xs font-semibold uppercase tracking-wider text-pine-700 transition-colors duration-300 hover:text-ember-500"
                          data-cursor-hover
                        >
                          Cancelar
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default ReservationsTable
