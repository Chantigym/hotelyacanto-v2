const FORMSPREE_FORM_ID = import.meta.env.VITE_FORMSPREE_FORM_ID

export async function notifyReservationByEmail(reservation) {
  if (!FORMSPREE_FORM_ID) return

  await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      _subject: `Nueva solicitud de reserva — ${reservation.guest.fullName}`,
      nombre: reservation.guest.fullName,
      email: reservation.guest.email,
      telefono: reservation.guest.phone,
      llegada: reservation.checkIn,
      salida: reservation.checkOut,
      noches: reservation.nights,
      habitacion: reservation.roomName,
      huespedes: reservation.guests,
      comentarios: reservation.notes || '—',
    }),
  })
}
