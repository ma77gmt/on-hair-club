import { business } from "../../data/business"
import { services } from "../../data/services"

export default function ServiciosPage() {
  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="border-b border-neutral-200 bg-[#f3f3ee]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#54582f]">
            Services
          </p>

          <h1 className="mt-5 max-w-5xl text-[clamp(2.8rem,6vw,5.5rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-neutral-950">
            Crafted around
            <br />
            style, care and precision
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-neutral-700">
            Una selección de servicios pensados para mantener una imagen cuidada,
            un resultado coherente y una experiencia alineada con la identidad de{" "}
            {business.name}.
          </p>
        </div>
      </section>

      {/* LISTADO DE SERVICIOS */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="grid gap-6">
            {services.map((service, index) => (
              <article
                key={service.title}
                className="rounded-[2rem] border border-neutral-200 bg-[#f7f7f2] p-8 soft-shadow transition hover:-translate-y-0.5 hover:border-[#54582f]/30"
              >
                <div className="grid gap-6 lg:grid-cols-[0.2fr_1fr_0.25fr] lg:items-start">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#54582f]">
                      0{index + 1}
                    </p>
                  </div>

                  <div>
                    <h2 className="text-3xl font-extrabold uppercase tracking-tight text-neutral-950">
                      {service.title}
                    </h2>

                    <p className="mt-4 max-w-3xl text-lg leading-8 text-neutral-700">
                      {service.description}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-4 lg:items-end">
                    <span className="rounded-full bg-[#54582f]/10 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-[#54582f]">
                      {service.price}
                    </span>

                    <a
                      href={business.booksyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:opacity-90 active:scale-[0.98]"
                    >
                      Reservar
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ENFOQUE */}
      <section className="bg-[#54582f]">
        <div className="mx-auto max-w-7xl px-6 py-24 text-white">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
                Our approach
              </p>

              <h2 className="mt-5 text-[clamp(2.3rem,5vw,4.4rem)] font-extrabold uppercase leading-[0.95] tracking-tight">
                More than a service,
                <br />
                a complete experience
              </h2>
            </div>

            <div>
              <p className="text-lg leading-8 text-white/85">
                En {business.name}, cada servicio forma parte de una experiencia
                pensada para combinar técnica, imagen y atención al detalle. No se
                trata solo del resultado final, sino de cómo se construye cada cita
                desde el primer momento.
              </p>

              <p className="mt-6 text-lg leading-8 text-white/85">
                Trabajamos para que el servicio encaje con tu estilo, tus necesidades
                y la forma en que quieres verte y sentirte al salir del salón.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="rounded-[2rem] border border-neutral-200 bg-[#f3f3ee] px-8 py-14 soft-shadow sm:px-12">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#54582f]">
              Bookings
            </p>

            <h2 className="mt-4 max-w-4xl text-4xl font-extrabold uppercase leading-tight tracking-tight text-neutral-950 sm:text-5xl">
              Ready to book your next appointment?
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-700">
              Reserva online y elige el servicio que mejor se adapta a ti. Rápido,
              claro y sin fricción.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href={business.booksyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-neutral-950 px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition hover:opacity-90 active:scale-[0.98]"
              >
                Reservar en Booksy
              </a>

              <a
                href={`https://wa.me/${business.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-white px-8 py-4 text-sm font-semibold uppercase tracking-wide text-neutral-950 transition hover:bg-neutral-50 active:scale-[0.98]"
              >
                Consultar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}