import { useState } from 'react'
import { LogOut } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { useReservations } from '../../hooks/useReservations'
import Container from '../ui/Container'
import ScrollReveal from '../ui/ScrollReveal'
import ReservationsTable from './ReservationsTable'
import ReservationDetailModal from './ReservationDetailModal'
import { hotelInfo } from '../../data/hotelInfo'

function AdminDashboard() {
  const { logout } = useAuth()
  const { reservations, changeStatus } = useReservations()
  const [selectedId, setSelectedId] = useState(null)

  const selectedReservation = reservations.find((r) => r.id === selectedId) ?? null

  const stats = [
    { label: 'Total', value: reservations.length },
    { label: 'Pendientes', value: reservations.filter((r) => r.status === 'pending').length },
    { label: 'Confirmadas', value: reservations.filter((r) => r.status === 'confirmed').length },
    { label: 'Canceladas', value: reservations.filter((r) => r.status === 'cancelled').length },
  ]

  return (
    <div className="min-h-screen bg-stone-100">
      <header className="border-b border-pine-200 bg-stone-50">
        <Container className="flex items-center justify-between py-6">
          <div>
            <h1 className="font-display text-2xl text-pine-800">{hotelInfo.name}</h1>
            <p className="text-xs uppercase tracking-[0.3em] text-ink-500">Panel de reservas</p>
          </div>
          <button
            type="button"
            onClick={logout}
            className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-ink-700 transition-colors duration-300 hover:text-ember-500"
            data-cursor-hover
          >
            <LogOut size={18} strokeWidth={1.5} /> Cerrar sesión
          </button>
        </Container>
      </header>

      <Container className="flex flex-col gap-10 py-12">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((stat, index) => (
            <ScrollReveal key={stat.label} delay={index * 80}>
              <div className="border border-pine-200 bg-stone-50 p-6 text-center transition-colors duration-300 hover:border-brass-300">
                <span className="font-display text-3xl text-pine-800">{stat.value}</span>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-ink-500">{stat.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ReservationsTable
          reservations={reservations}
          onUpdateStatus={changeStatus}
          onSelect={(reservation) => setSelectedId(reservation.id)}
        />
      </Container>

      {selectedReservation && (
        <ReservationDetailModal
          reservation={selectedReservation}
          onClose={() => setSelectedId(null)}
          onUpdateStatus={changeStatus}
        />
      )}
    </div>
  )
}

export default AdminDashboard
