import { business } from "../../data/business"

export function LocationSection() {
  return (
    <section className="bg-neutral-50">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-700">
            Contacto y ubicación
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Estamos en A Coruña
          </h2>

          <div className="mt-8 space-y-4 text-neutral-700">
            <p>
              <span className="font-medium text-neutral-900">Dirección:</span>{" "}
              {business.address}, {business.city}
            </p>
            <p>
              <span className="font-medium text-neutral-900">Teléfono:</span>{" "}
              {business.phone}
            </p>
            <p>
              <span className="font-medium text-neutral-900">Email:</span>{" "}
              {business.email}
            </p>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-semibold">Horario</h3>
            <ul className="mt-4 space-y-2 text-neutral-700">
              {business.hours.map((item) => (
                <li key={item.day} className="flex justify-between gap-6 border-b border-neutral-200 pb-2">
                  <span>{item.day}</span>
                  <span>{item.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="h-[420px] rounded-3xl bg-neutral-200" />
      </div>
    </section>
  )
}