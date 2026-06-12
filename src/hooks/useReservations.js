import { useContext } from 'react'
import { ReservationsContext } from '../context/ReservationsContext'

export function useReservations() {
  const ctx = useContext(ReservationsContext)
  if (!ctx) throw new Error('useReservations debe usarse dentro de ReservationsProvider')
  return ctx
}
