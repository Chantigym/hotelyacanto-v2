const ITEMS = [
  'Refugio de montaña',
  'Desde 1917',
  'Golf de 9 hoyos',
  'Valle de Calamuchita',
  'Piedra, madera y bosque de pinos',
  'Hospitalidad de herencia inglesa',
]

function MarqueeContent() {
  return (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {ITEMS.map((item) => (
        <span key={item} className="flex items-center gap-10 whitespace-nowrap">
          <span className="font-display text-lg font-light italic tracking-wide text-stone-50/90 md:text-xl">
            {item}
          </span>
          <span className="h-1.5 w-1.5 rotate-45 bg-brass-400" aria-hidden="true" />
        </span>
      ))}
    </div>
  )
}

function Marquee() {
  return (
    <div className="marquee-paused overflow-hidden border-y border-pine-700 bg-pine-900 py-5">
      <div className="flex w-max marquee-track" aria-hidden="true">
        <MarqueeContent />
        <MarqueeContent />
      </div>
      <span className="sr-only">
        Hotel Yacanto: refugio de montaña desde 1917, golf de 9 hoyos, Valle de Calamuchita.
      </span>
    </div>
  )
}

export default Marquee
