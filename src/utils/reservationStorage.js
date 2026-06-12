const STORAGE_KEY = 'hotelyacanto_reservations'

export function getReservations() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveReservations(reservations) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations))
}

export function addReservation(reservationData) {
  const reservations = getReservations()
  const newReservation = {
    id: `res_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    status: 'pending',
    createdAt: new Date().toISOString(),
    ...reservationData,
  }
  saveReservations([...reservations, newReservation])
  return newReservation
}

export function updateReservationStatus(id, status) {
  const updated = getReservations().map((r) => (r.id === id ? { ...r, status } : r))
  saveReservations(updated)
  return updated
}

export function deleteReservation(id) {
  const updated = getReservations().filter((r) => r.id !== id)
  saveReservations(updated)
  return updated
}

export { STORAGE_KEY }
