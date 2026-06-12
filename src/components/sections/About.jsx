import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../ui/ScrollReveal'
import { hotelInfo } from '../../data/hotelInfo'

const ABOUT_IMAGE = 'https://images.unsplash.com/photo-1518602164578-cd0074062767?q=80&w=1600&auto=format&fit=crop'

function About() {
  return (
    <section id="sobre-nosotros" className="scroll-mt-24 bg-stone-50 py-24 md:py-32">
      <Container className="grid items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
        <ScrollReveal>
          <div className="relative">
            <img
              src={ABOUT_IMAGE}
              alt="Fachada de piedra y madera del Hotel Yacanto"
              className="aspect-4/5 w-full object-cover"
            />
            <div className="absolute -bottom-6 -right-6 hidden h-32 w-32 border border-brass-400 md:block" />
          </div>
        </ScrollReveal>

        <div className="flex flex-col gap-10">
          <SectionHeading
            kicker="01 — Historia"
            title="Un molino, un refugio, un siglo de hospitalidad"
            subtitle={hotelInfo.history}
          />

          <div className="grid grid-cols-3 gap-6 border-t border-pine-200 pt-8">
            {hotelInfo.stats.map((stat) => (
              <div key={stat.label}>
                <span className="font-display text-3xl text-pine-800 md:text-4xl">{stat.value}</span>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-ink-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

export default About
