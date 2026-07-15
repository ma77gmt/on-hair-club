import { business } from "../../data/business"

const pillars = [
  {
    title: "Identidad",
    description:
      "Una peluquería con dirección visual y verbal propia. No seguimos tendencias, construimos criterio.",
  },
  {
    title: "Técnica",
    description:
      "Corte, color y cuidado capilar trabajados con precisión y atención al detalle en cada servicio.",
  },
  {
    title: "Experiencia",
    description:
      "Todo está pensado para romper la rutina y convertir cada cita en algo que merece la pena repetir.",
  },
]

export function BrandIntroSection() {
  return (
    <section id="the-club" className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#54582f]">
              The Club
            </p>

            <h2 className="mt-6 text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-neutral-950">
              More than a
              <br />
              hair appointment
            </h2>

            <p className="mt-8 max-w-xl text-lg leading-8 text-neutral-700">
              {business.name} nace en {business.city} con una idea clara:
              transformar una visita rutinaria en una experiencia cuidada,
              coherente y con identidad propia.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-[#54582f]/20 bg-[#54582f] p-10 text-white soft-shadow">
            <div className="absolute inset-0 bg-black/10" />

            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                Brand statement
              </p>

              <p className="mt-6 text-[clamp(1.8rem,4vw,2.6rem)] font-extrabold uppercase leading-[1.05] tracking-tight">
                We’re here
                <br />
                to cut routine,
                <br />
                not just hair
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="group rounded-[2rem] border border-neutral-200 bg-[#f7f7f2] p-8 transition hover:border-[#54582f]/40"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#54582f]">
                {pillar.title}
              </p>

              <p className="mt-5 text-lg leading-8 text-neutral-800">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}