import { createContext, useEffect, useState } from 'react'
import {
  getReservations,
  addReservation,
  updateReservationStatus,
  deleteReservation,
  STORAGE_KEY,
} from '../utils/reservationStorage'

export const ReservationsContext = createContext(null)

export function ReservationsProvider({ children }) {
  const [reservations, setReservations] = useState(() => getReservations())
  const [preselectedRoomType, setPreselectedRoomType] = useState(null)

  useEffect(() => {
    function handleStorage(event) {
      if (event.key === STORAGE_KEY) {
        setReservations(getReservations())
      }
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const addNewReservation = (data) => {
    const newReservation = addReservation(data)
    setReservations((prev) => [...prev, newReservation])
    return newReservation
  }

  const changeStatus = (id, status) => {
    setReservations(updateReservationStatus(id, status))
  }

  const removeReservation = (id) => {
    setReservations(deleteReservation(id))
  }

  const value = {
    reservations,
    addNewReservation,
    changeStatus,
    removeReservation,
    preselectedRoomType,
    setPreselectedRoomType,
  }

  return <ReservationsContext.Provider value={value}>{children}</ReservationsContext.Provider>
}
