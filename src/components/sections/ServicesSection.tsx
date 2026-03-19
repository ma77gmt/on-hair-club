import { services } from "../../data/services"

export function ServicesSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-700">
          Servicios destacados
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Servicios pensados para cuidar tu imagen y tu cabello
        </h2>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {services.map((service) => (
          <article
            key={service.title}
            className="rounded-3xl border border-neutral-200 p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl font-semibold">{service.title}</h3>
              <span className="whitespace-nowrap text-sm font-medium text-neutral-500">
                {service.price}
              </span>
            </div>

            <p className="mt-4 leading-7 text-neutral-700">
              {service.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}