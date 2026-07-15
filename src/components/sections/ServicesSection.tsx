import { services } from "../../data/services"
import { business } from "../../data/business"

export function ServicesSection() {
  return (
    <section className="border-y border-neutral-200 bg-[#f3f3ee]">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#54582f]">
              Services
            </p>

            <h2 className="mt-4 text-4xl font-extrabold uppercase leading-tight tracking-tight text-neutral-950 sm:text-5xl">
              Crafted around style, care and precision
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-700">
              Una selección de servicios pensados para mantener una imagen cuidada
              y un resultado coherente con tu estilo, tu rutina y tu cabello.
            </p>
          </div>

          <div className="grid gap-6">
            {services.map((service, index) => (
              <article
                key={service.title}
                className="rounded-[2rem] border border-neutral-200 bg-white p-8 soft-shadow transition hover:-translate-y-0.5 hover:border-[#54582f]/30"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#54582f]">
                      0{index + 1}
                    </p>
                    <h3 className="mt-3 text-2xl font-extrabold uppercase tracking-tight text-neutral-950">
                      {service.title}
                    </h3>
                  </div>

                  <span className="w-fit rounded-full bg-[#54582f]/10 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-[#54582f]">
                    {service.price}
                  </span>
                </div>

                <p className="mt-5 max-w-2xl leading-8 text-neutral-700">
                  {service.description}
                </p>

                <div className="mt-6">
                  <a
                    href={business.booksyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center text-sm font-semibold uppercase tracking-wide text-neutral-950 transition hover:text-[#54582f]"
                  >
                    Reservar servicio
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}