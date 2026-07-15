import { business } from "../../data/business"

export function LocationSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#54582f]">
            Location
          </p>

          <h2 className="mt-4 text-4xl font-extrabold uppercase leading-tight tracking-tight text-neutral-950 sm:text-5xl">
            Find the club in A Coruña
          </h2>

          <p className="mt-6 text-lg leading-8 text-neutral-700">
            Estamos en {business.address}, {business.postalCode}, {business.city}.
            Un espacio pensado para que la experiencia empiece antes incluso del servicio.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-neutral-200 bg-[#f7f7f2] p-8 soft-shadow">
            <div className="space-y-5 text-neutral-800">
              <p>
                <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#54582f]">
                  Address
                </span>
                <span className="mt-2 block text-lg font-semibold text-neutral-950">
                  {business.address}
                </span>
                <span className="block text-lg text-neutral-800">
                  {business.postalCode}, {business.city}
                </span>
              </p>

              <p>
                <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#54582f]">
                  Contact
                </span>
                <span className="mt-2 block text-lg font-semibold text-neutral-950">
                  {business.phone}
                </span>
                <span className="block text-lg text-neutral-800">
                  {business.email}
                </span>
              </p>

              <p>
                <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#54582f]">
                  Follow us
                </span>
                <span className="mt-2 block text-lg font-semibold text-neutral-950">
                  {business.instagram}
                </span>
              </p>
            </div>

            <div className="mt-10">
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#54582f]">
                Opening hours
              </h3>

              <ul className="mt-5 space-y-3">
                {business.hours.map((item) => (
                  <li
                    key={item.day}
                    className="flex justify-between gap-6 border-b border-neutral-200 pb-3 text-neutral-800"
                  >
                    <span className="font-medium">{item.day}</span>
                    <span>{item.hours}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 flex flex-col gap-4">
              <a
                href={business.booksyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-neutral-950 px-6 py-4 text-sm font-semibold uppercase tracking-wide text-white transition hover:opacity-90 active:scale-[0.98]"
              >
                Reservar en Booksy
              </a>

              <a
                href={business.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-neutral-300 px-6 py-4 text-sm font-semibold uppercase tracking-wide text-neutral-950 transition hover:bg-white active:scale-[0.98]"
              >
                Ver Instagram
              </a>
            </div>
          </div>

          <div className="flex flex-col">
            <div className="overflow-hidden rounded-[2rem] border border-neutral-200 bg-white soft-shadow">
              <iframe
                src={business.mapEmbedUrl}
                width="100%"
                height="100%"
                className="min-h-[480px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa de On Hair Club"
              />
            </div>

            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex w-full items-center justify-center rounded-full bg-[#54582f] px-6 py-4 text-sm font-semibold uppercase tracking-wide text-white transition hover:opacity-90 active:scale-[0.98]"
            >
              Abrir en Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}