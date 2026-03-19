import { business } from "../../data/business"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="border-b bg-neutral-50">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-700">
            Peluquería en A Coruña
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl md:text-6xl">
            Estilo, técnica y cuidado en cada visita
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-700">
            {business.description}
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href={business.booksyUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-black px-6 py-3 text-center text-sm font-medium text-white transition hover:opacity-90"
            >
              Reservar cita
            </a>

            <a
              href={`https://wa.me/${business.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-neutral-300 px-6 py-3 text-center text-neutral-900 text-sm font-medium transition hover:bg-neutral-100"
            >
              Hablar por WhatsApp
            </a>
          </div>
        </div>
<div className="relative flex h-[380px] items-center justify-center overflow-hidden rounded-3xl bg-neutral-200 md:h-[420px]">
  <Image
    src="/entrada.webp"
    alt="Peluquería en A Coruña"
    fill
    className="object-contain grayscale contrast-125 brightness-90"
    priority
  />
</div>
      </div>
    </section>
  )
}