import Link from "next/link"
import { business } from "../../data/business"

export function Footer() {
  return (
    <footer className="border-t bg-neutral-50">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-semibold">{business.name}</h3>
          <p className="mt-3 text-sm leading-6 text-neutral-600">
            {business.description}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-neutral-900">
            Contacto
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-neutral-600">
            <li>{business.address}</li>
            <li>{business.city}</li>
            <li>{business.phone}</li>
            <li>{business.email}</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-neutral-900">
            Enlaces
          </h4>
          <div className="mt-3 flex flex-col gap-2 text-sm text-neutral-600">
            <Link href="/servicios" className="hover:text-black">
              Servicios
            </Link>
            <Link href="/galeria" className="hover:text-black">
              Galería
            </Link>
            <Link href="/contacto" className="hover:text-black">
              Contacto
            </Link>
            <Link href="/reservar" className="hover:text-black">
              Reservar cita
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}