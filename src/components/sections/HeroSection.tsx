import Image from "next/image"
import { business } from "../../data/business"

export function HeroSection() {
  return (
    <section className="relative border-b border-neutral-200">
      {/* MOBILE HERO */}
      <div className="relative block md:hidden">
        <div className="relative h-[88svh] w-full overflow-hidden">
          <Image
            src={business.heroImage}
            alt="On Hair Club"
            fill
            priority
            className="object-cover grayscale scale-[1.03]"
          />

          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10" />

          <div className="absolute inset-0 flex flex-col justify-end px-6 pb-10 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              {business.city} · {business.address}
            </p>

            <h1 className="mt-4 text-[2.6rem] font-extrabold uppercase leading-[0.98] tracking-tight">
              ON HAIR CLUB
            </h1>

            <h2 className="mt-4 text-[1.45rem] font-extrabold uppercase leading-[1.05] tracking-tight">
              We’re here to cut routine,
              <br />
              not just hair
            </h2>

            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
              The club is open
            </p>

            <p className="mt-5 max-w-xs text-sm leading-6 text-white/80">
              Corte, color y cuidado capilar en A Coruña con una identidad propia.
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={business.booksyUrl}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center rounded-full bg-white px-6 py-4 text-sm font-semibold uppercase tracking-wide text-black active:scale-[0.97]"
              >
                Reservar en Booksy
              </a>

              <a
                href={business.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center rounded-full border border-white/25 px-6 py-4 text-sm font-semibold uppercase tracking-wide text-white hover:bg-white/10"
              >
                Ver ubicación
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* DESKTOP HERO */}
      <div className="hidden bg-[#f3f3ee] md:block">
        <div className="premium-container mx-auto grid gap-14 px-6 py-20 md:grid-cols-2 md:items-center lg:px-10 lg:py-24">
          <div className="section-reveal">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#54582f]">
              {business.city} · {business.address}
            </p>

            <h1 className="mt-6 text-5xl font-extrabold uppercase tracking-tight text-neutral-950 sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
              {business.name}
            </h1>

            <h2 className="mt-6 max-w-2xl text-3xl font-extrabold uppercase leading-[0.98] tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl">
              We’re here to cut routine, not just hair
            </h2>

            <p className="mt-6 max-w-lg text-lg leading-8 text-neutral-700">
              Corte, color y cuidado capilar en A Coruña. Una experiencia de peluquería con identidad propia.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href={business.booksyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-neutral-950 px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white soft-shadow hover:-translate-y-0.5 hover:opacity-95 active:scale-[0.98]"
              >
                Reservar en Booksy
              </a>

              <a
                href={business.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-white px-8 py-4 text-sm font-semibold uppercase tracking-wide text-neutral-950 hover:-translate-y-0.5 hover:bg-neutral-50 active:scale-[0.98]"
              >
                Ver ubicación
              </a>
            </div>
          </div>

          <div className="section-reveal relative overflow-hidden rounded-[2rem] border border-neutral-200 bg-white soft-shadow">
            <div className="relative h-[560px]">
              <Image
                src={business.heroImage}
                alt="On Hair Club"
                fill
                className="object-cover grayscale scale-[1.02]"
              />
              <div className="absolute inset-0 bg-black/10" />
            </div>

            <div className="glass-dark absolute bottom-0 left-0 right-0 border-t border-white/15 px-6 py-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/65">
                On Hair Club · A Coruña
              </p>
              <p className="mt-2 text-sm font-semibold uppercase leading-relaxed text-white sm:text-base">
                We don’t just cut hair. We cut routine.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}