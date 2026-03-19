import { business } from "../../data/business"

export function FinalCtaSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="rounded-3xl bg-black px-8 py-12 text-white sm:px-12">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/70">
          Reserva online
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Pide tu cita en pocos clics
        </h2>
        <p className="mt-4 max-w-2xl leading-7 text-white/80">
          Accede a nuestra reserva online y elige el servicio y horario que mejor se adapten a ti.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <a
            href={business.booksyUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-white px-6 py-3 text-center text-sm font-medium text-black transition hover:opacity-90"
          >
            Reservar ahora
          </a>

          <a
            href={`https://wa.me/${business.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/20 px-6 py-3 text-center text-sm font-medium text-white transition hover:bg-white/10"
          >
            Consultar por WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}