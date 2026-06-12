import { X } from 'lucide-react'
import { formatDate, formatDateTime } from '../../utils/formatters'
import ReservationStatusBadge from '../reservations/ReservationStatusBadge'

const STATUS_OPTIONS = [
  { value: 'pending', label: 'Pendiente' },
  { value: 'confirmed', label: 'Confirmada' },
  { value: 'cancelled', label: 'Cancelada' },
]

function ReservationDetailModal({ reservation, onClose, onUpdateStatus }) {
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-900/60 p-4 animate-fade-in backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg animate-fade-up bg-stone-50 p-8 opacity-0 [animation-duration:0.4s]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div>
            <h2 className="font-display text-2xl text-ink-900">{reservation.guest.fullName}</h2>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-ink-500">
              Solicitada el {formatDateTime(reservation.createdAt)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="text-ink-500 transition-colors duration-300 hover:text-ember-500"
            data-cursor-hover
          >
            <X size={24} strokeWidth={1.5} />
          </button>
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-6 text-sm">
          <div>
            <dt className="text-xs uppercase tracking-[0.2em] text-ink-500">Llegada</dt>
            <dd className="mt-1 text-ink-900">{formatDate(reservation.checkIn)}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.2em] text-ink-500">Salida</dt>
            <dd className="mt-1 text-ink-900">{formatDate(reservation.checkOut)}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.2em] text-ink-500">Habitación</dt>
            <dd className="mt-1 text-ink-900">{reservation.roomName}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.2em] text-ink-500">Huéspedes</dt>
            <dd className="mt-1 text-ink-900">{reservation.guests}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.2em] text-ink-500">Email</dt>
            <dd className="mt-1 text-ink-900">{reservation.guest.email}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.2em] text-ink-500">Teléfono</dt>
            <dd className="mt-1 text-ink-900">{reservation.guest.phone}</dd>
          </div>
        </dl>

        {reservation.notes && (
          <div className="mt-6">
            <dt className="text-xs uppercase tracking-[0.2em] text-ink-500">Comentarios</dt>
            <dd className="mt-1 text-sm text-ink-700">{reservation.notes}</dd>
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-pine-200 pt-6">
          <ReservationStatusBadge status={reservation.status} />
          <div className="flex flex-wrap gap-2">
            {STATUS_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => onUpdateStatus(reservation.id, option.value)}
                disabled={reservation.status === option.value}
                className="border border-pine-200 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-pine-700 transition-colors duration-300 hover:border-brass-400 disabled:cursor-not-allowed disabled:opacity-40"
                data-cursor-hover
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReservationDetailModal
