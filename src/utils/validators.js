const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_REGEX = /^[\d\s+()-]{6,}$/

export function validateReservationForm(values) {
  const errors = {}

  if (!values.checkIn) {
    errors.checkIn = 'Seleccioná una fecha de llegada.'
  }

  if (!values.checkOut) {
    errors.checkOut = 'Seleccioná una fecha de salida.'
  } else if (values.checkIn && values.checkOut <= values.checkIn) {
    errors.checkOut = 'La salida debe ser posterior a la llegada.'
  }

  if (!values.roomType) {
    errors.roomType = 'Elegí un tipo de habitación.'
  }

  if (!values.guests || Number(values.guests) < 1) {
    errors.guests = 'Indicá al menos 1 huésped.'
  }

  if (!values.fullName || values.fullName.trim().length < 3) {
    errors.fullName = 'Ingresá tu nombre completo.'
  }

  if (!values.email || !EMAIL_REGEX.test(values.email)) {
    errors.email = 'Ingresá un email válido.'
  }

  if (!values.phone || !PHONE_REGEX.test(values.phone)) {
    errors.phone = 'Ingresá un teléfono de contacto válido.'
  }

  return errors
}
