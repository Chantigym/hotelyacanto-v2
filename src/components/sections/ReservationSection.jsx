import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import ReservationForm from '../reservations/ReservationForm'

function ReservationSection() {
  return (
    <section id="reservas" className="scroll-mt-24 bg-stone-50 py-24 md:py-32">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          kicker="06 — Reservas"
          title="Contanos cuándo te esperamos"
          subtitle="Completá el formulario y nuestro equipo confirmará la disponibilidad para tus fechas."
          align="center"
        />
        <div className="mx-auto w-full max-w-3xl">
          <ReservationForm />
        </div>
      </Container>
    </section>
  )
}

export default ReservationSection
