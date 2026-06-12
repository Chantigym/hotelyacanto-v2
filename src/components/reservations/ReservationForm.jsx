import { useEffect, useState } from 'react'
import { useReservations } from '../../hooks/useReservations'
import { rooms } from '../../data/rooms'
import { validateReservationForm } from '../../utils/validators'
import { nightsBetween } from '../../utils/formatters'
import { notifyReservationByEmail } from '../../utils/notifyReservation'
import Button from '../ui/Button'

const initialForm = {
  checkIn: '',
  checkOut: '',
  roomType: '',
  guests: 2,
  fullName: '',
  email: '',
  phone: '',
  notes: '',
}

const inputClass =
  'w-full border-b border-pine-300 bg-transparent py-3 text-sm text-ink-900 placeholder:text-ink-300 focus:border-ember-500 focus:outline-none'
const labelClass = 'text-xs font-semibold uppercase tracking-[0.2em] text-ink-500'

function ReservationForm() {
  const { addNewReservation, preselectedRoomType, setPreselectedRoomType } = useReservations()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)

  useEffect(() => {
    if (preselectedRoomType) {
      setForm((prev) => ({ ...prev, roomType: preselectedRoomType }))
      setPreselectedRoomType(null)
    }
  }, [preselectedRoomType, setPreselectedRoomType])

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    setSubmitted(false)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const validationErrors = validateReservationForm(form)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) return

    const room = rooms.find((r) => r.slug === form.roomType)

    const reservation = addNewReservation({
      checkIn: form.checkIn,
      checkOut: form.checkOut,
      nights: nightsBetween(form.checkIn, form.checkOut),
      roomType: form.roomType,
      roomName: room ? room.name : form.roomType,
      guests: Number(form.guests),
      guest: {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
      },
      notes: form.notes.trim(),
    })

    setForm(initialForm)
    setSubmitted(true)

    setSending(true)
    try {
      await notifyReservationByEmail(reservation)
    } catch {
      // El pedido ya quedo guardado localmente; el envio del email es best-effort.
    } finally {
      setSending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-8 md:grid-cols-2">
      <div className="flex flex-col gap-2">
        <label className={labelClass} htmlFor="checkIn">
          Llegada
        </label>
        <input
          id="checkIn"
          type="date"
          value={form.checkIn}
          onChange={handleChange('checkIn')}
          className={inputClass}
        />
        {errors.checkIn && <span className="text-xs text-ember-600">{errors.checkIn}</span>}
      </div>

      <div className="flex flex-col gap-2">
        <label className={labelClass} htmlFor="checkOut">
          Salida
        </label>
        <input
          id="checkOut"
          type="date"
          value={form.checkOut}
          min={form.checkIn || undefined}
          onChange={handleChange('checkOut')}
          className={inputClass}
        />
        {errors.checkOut && <span className="text-xs text-ember-600">{errors.checkOut}</span>}
      </div>

      <div className="flex flex-col gap-2">
        <label className={labelClass} htmlFor="roomType">
          Tipo de habitación
        </label>
        <select id="roomType" value={form.roomType} onChange={handleChange('roomType')} className={inputClass}>
          <option value="">Seleccionar...</option>
          {rooms.map((room) => (
            <option key={room.slug} value={room.slug}>
              {room.name}
            </option>
          ))}
        </select>
        {errors.roomType && <span className="text-xs text-ember-600">{errors.roomType}</span>}
      </div>

      <div className="flex flex-col gap-2">
        <label className={labelClass} htmlFor="guests">
          Huéspedes
        </label>
        <input
          id="guests"
          type="number"
          min="1"
          max="10"
          value={form.guests}
          onChange={handleChange('guests')}
          className={inputClass}
        />
        {errors.guests && <span className="text-xs text-ember-600">{errors.guests}</span>}
      </div>

      <div className="flex flex-col gap-2">
        <label className={labelClass} htmlFor="fullName">
          Nombre completo
        </label>
        <input
          id="fullName"
          type="text"
          value={form.fullName}
          onChange={handleChange('fullName')}
          placeholder="Tu nombre"
          className={inputClass}
        />
        {errors.fullName && <span className="text-xs text-ember-600">{errors.fullName}</span>}
      </div>

      <div className="flex flex-col gap-2">
        <label className={labelClass} htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={form.email}
          onChange={handleChange('email')}
          placeholder="tu@email.com"
          className={inputClass}
        />
        {errors.email && <span className="text-xs text-ember-600">{errors.email}</span>}
      </div>

      <div className="flex flex-col gap-2">
        <label className={labelClass} htmlFor="phone">
          Teléfono
        </label>
        <input
          id="phone"
          type="tel"
          value={form.phone}
          onChange={handleChange('phone')}
          placeholder="+54 ..."
          className={inputClass}
        />
        {errors.phone && <span className="text-xs text-ember-600">{errors.phone}</span>}
      </div>

      <div className="flex flex-col gap-2 md:col-span-2">
        <label className={labelClass} htmlFor="notes">
          Comentarios (opcional)
        </label>
        <textarea
          id="notes"
          rows={3}
          value={form.notes}
          onChange={handleChange('notes')}
          placeholder="Pedidos especiales, horarios de llegada, etc."
          className={`${inputClass} resize-none`}
        />
      </div>

      <div className="flex flex-col items-start gap-4 md:col-span-2">
        <Button type="submit" variant="primary">
          Enviar solicitud
        </Button>
        {submitted && (
          <p className="text-sm text-pine-700">
            ¡Gracias! Hemos recibido tu solicitud. Nuestro equipo te contactará a la brevedad para confirmar
            disponibilidad.
          </p>
        )}
      </div>
    </form>
  )
}

export default ReservationForm
