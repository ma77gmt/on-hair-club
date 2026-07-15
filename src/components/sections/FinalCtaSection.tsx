import { business } from "../../data/business"

export function FinalCtaSection() {
  return (
    <section className="bg-[#54582f]">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="rounded-[2rem] border border-white/15 bg-black/10 px-8 py-14 text-white backdrop-blur-sm sm:px-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
            The Club is open
          </p>

          <h2 className="mt-4 max-w-4xl text-4xl font-extrabold uppercase leading-tight tracking-tight sm:text-5xl">
            Ready to book your next appointment?
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">
            Reserva online en {business.name} y accede a una experiencia de peluquería
            donde la técnica, el espacio y la identidad forman parte del resultado.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href={business.booksyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-sm font-semibold uppercase tracking-wide text-neutral-950 transition hover:opacity-90 active:scale-[0.98]"
            >
              Reservar en Booksy
            </a>

            <a
              href={`https://wa.me/${business.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/25 px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-white/10 active:scale-[0.98]"
            >
              Hablar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}