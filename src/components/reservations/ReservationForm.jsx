import { useEffect, useState } from 'react'
import { BedDouble, Calendar, CheckCircle2, Mail, MessageSquare, Phone, User, Users } from 'lucide-react'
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
  'w-full border-b border-pine-200 bg-transparent py-3 text-sm text-ink-900 placeholder:text-ink-300 focus:outline-none'
const labelClass =
  'flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-ink-500 transition-colors duration-300 group-focus-within:text-ember-500'
const underlineClass =
  'pointer-events-none absolute bottom-0 left-1/2 h-px w-0 -translate-x-1/2 bg-ember-500 transition-all duration-300 ease-out group-focus-within:w-full'

function Field({ label, icon: Icon, error, children, className = '' }) {
  return (
    <div className={`group flex flex-col gap-2 ${className}`}>
      <label className={labelClass} htmlFor={label.id}>
        {Icon && <Icon size={14} strokeWidth={1.75} />}
        {label.text}
      </label>
      <div className="relative">
        {children}
        <span className={underlineClass} />
      </div>
      {error && <span className="text-xs text-ember-600">{error}</span>}
    </div>
  )
}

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
      <Field label={{ id: 'checkIn', text: 'Llegada' }} icon={Calendar} error={errors.checkIn}>
        <input
          id="checkIn"
          type="date"
          value={form.checkIn}
          onChange={handleChange('checkIn')}
          className={inputClass}
        />
      </Field>

      <Field label={{ id: 'checkOut', text: 'Salida' }} icon={Calendar} error={errors.checkOut}>
        <input
          id="checkOut"
          type="date"
          value={form.checkOut}
          min={form.checkIn || undefined}
          onChange={handleChange('checkOut')}
          className={inputClass}
        />
      </Field>

      <Field label={{ id: 'roomType', text: 'Tipo de habitación' }} icon={BedDouble} error={errors.roomType}>
        <select id="roomType" value={form.roomType} onChange={handleChange('roomType')} className={inputClass}>
          <option value="">Seleccionar...</option>
          {rooms.map((room) => (
            <option key={room.slug} value={room.slug}>
              {room.name}
            </option>
          ))}
        </select>
      </Field>

      <Field label={{ id: 'guests', text: 'Huéspedes' }} icon={Users} error={errors.guests}>
        <input
          id="guests"
          type="number"
          min="1"
          max="10"
          value={form.guests}
          onChange={handleChange('guests')}
          className={inputClass}
        />
      </Field>

      <Field label={{ id: 'fullName', text: 'Nombre completo' }} icon={User} error={errors.fullName}>
        <input
          id="fullName"
          type="text"
          value={form.fullName}
          onChange={handleChange('fullName')}
          placeholder="Tu nombre"
          className={inputClass}
        />
      </Field>

      <Field label={{ id: 'email', text: 'Email' }} icon={Mail} error={errors.email}>
        <input
          id="email"
          type="email"
          value={form.email}
          onChange={handleChange('email')}
          placeholder="tu@email.com"
          className={inputClass}
        />
      </Field>

      <Field label={{ id: 'phone', text: 'Teléfono' }} icon={Phone} error={errors.phone}>
        <input
          id="phone"
          type="tel"
          value={form.phone}
          onChange={handleChange('phone')}
          placeholder="+54 ..."
          className={inputClass}
        />
      </Field>

      <Field label={{ id: 'notes', text: 'Comentarios (opcional)' }} icon={MessageSquare} className="md:col-span-2">
        <textarea
          id="notes"
          rows={3}
          value={form.notes}
          onChange={handleChange('notes')}
          placeholder="Pedidos especiales, horarios de llegada, etc."
          className={`${inputClass} resize-none`}
        />
      </Field>

      <div className="flex flex-col items-start gap-4 md:col-span-2">
        <Button type="submit" variant="primary" disabled={sending}>
          {sending ? 'Enviando...' : 'Enviar solicitud'}
        </Button>
        {submitted && (
          <p className="flex animate-fade-up items-start gap-3 text-sm text-pine-700 opacity-0">
            <CheckCircle2 size={20} strokeWidth={1.5} className="mt-0.5 shrink-0 text-pine-600" />
            ¡Gracias! Hemos recibido tu solicitud. Nuestro equipo te contactará a la brevedad para confirmar
            disponibilidad.
          </p>
        )}
      </div>
    </form>
  )
}

export default ReservationForm
