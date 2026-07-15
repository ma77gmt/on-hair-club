import Link from "next/link"
import { business } from "../../data/business"

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-[#f3f3ee]">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          
          <div>
            <p className="text-[2rem] font-black uppercase leading-none tracking-tight text-neutral-950 sm:text-[2.75rem]">
              ON
              <br />
              HAIR
              <br />
              CLUB
            </p>

            <p className="mt-6 max-w-md text-base leading-7 text-neutral-700">
              {business.tagline}
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#54582f]">
              Contact
            </p>

            <div className="mt-5 space-y-3 text-neutral-800">
              <p>{business.address}</p>
              <p>
                {business.postalCode}, {business.city}
              </p>
              <p>{business.phone}</p>
              <p>{business.email}</p>
              <p>{business.instagram}</p>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#54582f]">
              Navigation
            </p>

            <div className="mt-5 flex flex-col gap-3 text-neutral-800">
              <Link href="/servicios" className="transition hover:text-[#54582f]">
                Services
              </Link>
              <Link href="/galeria" className="transition hover:text-[#54582f]">
                Gallery
              </Link>
              <Link href="/contacto" className="transition hover:text-[#54582f]">
                Contact
              </Link>
              <a
                href={business.booksyUrl}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-[#54582f]"
              >
                Bookings
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-neutral-200 pt-6">
          <p className="text-sm uppercase tracking-[0.16em] text-neutral-500">
            © 2025 {business.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}