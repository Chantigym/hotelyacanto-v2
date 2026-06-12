import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../ui/ScrollReveal'
import RoomCard from '../rooms/RoomCard'
import { rooms } from '../../data/rooms'

function Rooms() {
  return (
    <section id="habitaciones" className="scroll-mt-24 bg-stone-100 py-24 md:py-32">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          kicker="02 — Habitaciones"
          title="Espacios pensados para el descanso"
          subtitle="Tres formas de vivir Yacanto, todas con vista a la sierra y el detalle artesanal que distingue al hotel desde 1917."
        />
        <div className="grid gap-8 md:grid-cols-2">
          {rooms.map((room) => (
            <ScrollReveal key={room.id} className={room.featured ? 'md:col-span-2' : ''}>
              <RoomCard room={room} />
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Rooms
