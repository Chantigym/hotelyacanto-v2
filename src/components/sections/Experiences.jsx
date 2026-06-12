import { Activity, Car, CircleDot, Flag, PartyPopper, Sparkles, UtensilsCrossed, Waves } from 'lucide-react'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../ui/ScrollReveal'
import { experiences } from '../../data/experiences'

const ICONS = {
  Flag,
  CircleDot,
  Activity,
  Waves,
  Sparkles,
  UtensilsCrossed,
  PartyPopper,
  Car,
}

function Experiences() {
  return (
    <section id="experiencias" className="scroll-mt-24 bg-pine-900 py-24 text-stone-50 md:py-32">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          kicker="03 — Experiencias"
          title="Días llenos, a tu propio ritmo"
          subtitle="Del green a la pileta, del spa al fuego de la chimenea: experiencias para cada momento de la estadía."
          light
        />
        <div className="grid grid-cols-2 gap-px bg-pine-700 md:grid-cols-4">
          {experiences.map((experience, index) => {
            const Icon = ICONS[experience.icon]
            return (
              <ScrollReveal key={experience.id} delay={index * 60}>
                <div className="flex h-full flex-col gap-4 bg-pine-900 p-8">
                  {Icon && <Icon className="text-brass-400" size={28} strokeWidth={1.5} />}
                  <h3 className="font-display text-lg text-stone-50">{experience.title}</h3>
                  <p className="text-sm leading-relaxed text-stone-300">{experience.description}</p>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default Experiences
