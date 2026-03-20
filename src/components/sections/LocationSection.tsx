import { business } from "../../data/business"

export function LocationSection() {
  return (
    <section className="bg-neutral-50">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2">
        
        {/* Columna izquierda */}
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-700">
            Contacto y ubicación
          </p>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            Estamos en A Coruña
          </h2>

          <div className="mt-8 space-y-4 text-neutral-700">
            <p>
              <span className="font-semibold text-neutral-900">Dirección:</span>{" "}
              {business.address}, {business.city}
            </p>
            <p>
              <span className="font-semibold text-neutral-900">Teléfono:</span>{" "}
              {business.phone}
            </p>
            <p>
              <span className="font-semibold text-neutral-900">Email:</span>{" "}
              {business.email}
            </p>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-semibold text-neutral-900">Horario</h3>
            <ul className="mt-4 space-y-2 text-neutral-700">
              {business.hours.map((item) => (
                <li
                  key={item.day}
                  className="flex justify-between gap-6 border-b border-neutral-200 pb-2"
                >
                  <span>{item.day}</span>
                  <span>{item.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <a
              href={business.booksyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-full border border-neutral-300 px-6 py-3 text-sm font-medium text-neutral-900 transition hover:bg-neutral-100"
            >
              Reservar cita
            </a>
          </div>
        </div>

        {/* Columna derecha */}
        <div className="flex flex-col">
          <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-white">
            <iframe
              src={business.mapEmbedUrl}
              width="100%"
              height="100%"
              className="min-h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa de On Hair Club"
            />
          </div>

          <a
            href={business.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 flex w-full items-center justify-center rounded-2xl bg-black px-6 py-4 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Abrir en Google Maps
          </a>
        </div>

      </div>
    </section>
  )
}