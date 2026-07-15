const benefits = [
  {
    title: "Direction",
    description:
      "Cada decisión, desde el servicio hasta el espacio, responde a una idea de marca clara y reconocible.",
  },
  {
    title: "Precision",
    description:
      "Trabajamos con técnica, criterio y atención al detalle para que el resultado esté a la altura de la experiencia.",
  },
  {
    title: "Atmosphere",
    description:
      "La cita no empieza en el espejo, empieza en el momento en que entras en el espacio y conectas con el ambiente.",
  },
]

export function BenefitsSection() {
  return (
    <section className="bg-[#f3f3ee]">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#54582f]">
            Why On Hair Club
          </p>

          <h2 className="mt-5 text-[clamp(2.3rem,5vw,4.2rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-neutral-950">
            A modern salon
            <br />
            built with intention
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {benefits.map((benefit) => (
            <article
              key={benefit.title}
              className="rounded-[2rem] border border-neutral-200 bg-white p-8 transition hover:border-[#54582f]/30"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#54582f]">
                {benefit.title}
              </p>

              <p className="mt-5 text-lg leading-8 text-neutral-800">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}