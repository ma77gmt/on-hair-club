const benefits = [
  {
    title: "Atención personalizada",
    description:
      "Cada servicio se adapta a tu estilo, tus facciones y las necesidades reales de tu cabello.",
  },
  {
    title: "Técnica y resultado",
    description:
      "Trabajamos para conseguir acabados cuidados, duraderos y coherentes con lo que buscas.",
  },
  {
    title: "Experiencia cómoda",
    description:
      "Queremos que reservar, llegar y salir satisfecha sea un proceso sencillo y agradable.",
  },
]

export function BenefitsSection() {
  return (
    <section className="bg-neutral-50">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-700">
            Por qué elegirnos
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Una peluquería donde la atención importa tanto como el resultado
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {benefits.map((benefit) => (
            <article
              key={benefit.title}
              className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-neutral-200"
            >
              <h3 className="text-xl font-semibold">{benefit.title}</h3>
              <p className="mt-4 leading-7 text-neutral-700">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}