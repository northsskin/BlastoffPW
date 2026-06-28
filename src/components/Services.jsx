import Reveal from './Reveal.jsx'
import {
  DrivewayIcon,
  WalkwayIcon,
  PatioIcon,
  DeckIcon,
  FenceIcon,
  TrashCanIcon,
} from './ServiceIcons.jsx'

// ---------------------------------------------------------------------------
// Services — "What We Clean". Six cards, each a line icon + one-liner + price.
// Copy is final (from the brief). On a white background section.
// ---------------------------------------------------------------------------

const SERVICES = [
  {
    Icon: DrivewayIcon,
    name: 'Driveways',
    desc: 'Oil stains, tire marks, and years of buildup, lifted in under an hour.',
    price: '$60–$150',
    note: 'depending on size',
  },
  {
    Icon: WalkwayIcon,
    name: 'Walkways & Steps',
    desc: 'The first thing your guests see, finally moss- and grime-free.',
    price: 'From $30',
  },
  {
    Icon: PatioIcon,
    name: 'Patios',
    desc: 'Bring back the surface you actually want to sit on.',
    price: '$60–$100',
  },
  {
    Icon: DeckIcon,
    name: 'Decks',
    desc: 'Wood or composite, cleaned carefully without damaging the finish.',
    price: '$75–$150',
  },
  {
    Icon: FenceIcon,
    name: 'Fences',
    desc: 'Strip away mildew and gray buildup, panel by panel.',
    price: '$1–$2',
    note: 'per linear foot',
  },
  {
    Icon: TrashCanIcon,
    name: 'Trash Cans',
    desc: 'Because nobody wants to open a bin that smells like last August.',
    price: '$10–$15',
    note: 'each',
  },
]

export default function Services() {
  return (
    <section id="services" className="section-pad bg-white">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="telemetry text-sm text-spray">What We Clean</p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-h2">
            Pick your surface. We&apos;ll handle the rest.
          </h2>
        </Reveal>

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal as="li" key={s.name} index={i}>
              <ServiceCard {...s} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ServiceCard({ Icon, name, desc, price, note }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cloud text-spray">
        <Icon className="h-7 w-7" />
      </span>
      <h3 className="mt-5 text-h3">{name}</h3>
      <p className="mt-2 flex-1 text-base text-slate-600">{desc}</p>
      <p className="mt-5 border-t border-slate-200 pt-4">
        <span className="telemetry text-base font-medium text-navy-900">{price}</span>
        {note ? <span className="ml-2 text-sm text-slate-600">{note}</span> : null}
      </p>
    </article>
  )
}
