import { business } from "../../data/business"

export default function ContactoPage() {
  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="border-b border-neutral-200 bg-[#f3f3ee]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#54582f]">
            Contact
          </p>

          <h1 className="mt-5 max-w-5xl text-[clamp(2.8rem,6vw,5.5rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-neutral-950">
            Find the club
            <br />
            and get in touch
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-neutral-700">
            Toda la información que necesitas para visitarnos, reservar tu cita o
            contactar con {business.name} en A Coruña.
          </p>
        </div>
      </section>

      {/* INFO + MAPA */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-24 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-neutral-200 bg-[#f7f7f2] p-8 soft-shadow">
            <div className="space-y-8">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#54582f]">
                  Address
                </p>
                <p className="mt-3 text-2xl font-extrabold uppercase tracking-tight text-neutral-950">
                  {business.address}
                </p>
                <p className="mt-2 text-lg leading-8 text-neutral-700">
                  {business.postalCode}, {business.city}
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#54582f]">
                  Contact
                </p>
                <div className="mt-3 space-y-2 text-lg leading-8 text-neutral-700">
                  <p>{business.phone}</p>
                  <p>{business.email}</p>
                  <p>{business.instagram}</p>
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#54582f]">
                  Opening hours
                </p>

                <ul className="mt-4 space-y-3">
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

              <div className="flex flex-col gap-4 pt-2">
                <a
                  href={business.booksyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-neutral-950 px-6 py-4 text-sm font-semibold uppercase tracking-wide text-white transition hover:opacity-90 active:scale-[0.98]"
                >
                  Reservar en Booksy
                </a>

                <a
                  href={`https://wa.me/${business.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-white px-6 py-4 text-sm font-semibold uppercase tracking-wide text-neutral-950 transition hover:bg-neutral-50 active:scale-[0.98]"
                >
                  Hablar por WhatsApp
                </a>

                <a
                  href={business.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-white px-6 py-4 text-sm font-semibold uppercase tracking-wide text-neutral-950 transition hover:bg-neutral-50 active:scale-[0.98]"
                >
                  Ver Instagram
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col">
            <div className="overflow-hidden rounded-[2rem] border border-neutral-200 bg-white soft-shadow">
              <iframe
                src={business.mapEmbedUrl}
                width="100%"
                height="100%"
                className="min-h-[560px] w-full"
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
      </section>

      {/* BLOQUE FINAL */}
      <section className="bg-[#54582f]">
        <div className="mx-auto max-w-7xl px-6 py-24 text-white">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
                Visit the club
              </p>

              <h2 className="mt-5 text-[clamp(2.3rem,5vw,4.4rem)] font-extrabold uppercase leading-[0.95] tracking-tight">
                Everything ready
                <br />
                for your next visit
              </h2>
            </div>

            <div>
              <p className="text-lg leading-8 text-white/85">
                En {business.name}, queremos que reservar, encontrarnos y vivir la
                experiencia sea un proceso claro y sin fricción. Si necesitas más
                información, puedes escribirnos directamente o reservar online en
                pocos clics.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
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
                  Contactar ahora
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}