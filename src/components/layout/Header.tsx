"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { business } from "../../data/business"

const navItems = [
  { href: "/reservar", label: "Bookings" },
  { href: "/servicios", label: "Services" },
  { href: "/#the-club", label: "The Club" },
  { href: "/galeria", label: "Gallery" },
  { href: "/contacto", label: "Contact" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-black/5 bg-[#f3f3ee]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="text-xl font-black uppercase tracking-tight text-neutral-950 sm:text-3xl"
          >
            {business.name}
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <Link
              href="/servicios"
              className="text-sm font-semibold uppercase tracking-wide text-neutral-900 transition hover:text-[#54582f]"
            >
              Services
            </Link>
            <Link
              href="/galeria"
              className="text-sm font-semibold uppercase tracking-wide text-neutral-900 transition hover:text-[#54582f]"
            >
              Gallery
            </Link>
            <Link
              href="/contacto"
              className="text-sm font-semibold uppercase tracking-wide text-neutral-900 transition hover:text-[#54582f]"
            >
              Contact
            </Link>
            <a
              href={business.booksyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-neutral-950 px-5 py-3 text-sm font-semibold uppercase tracking-wide text-white soft-shadow transition hover:-translate-y-0.5 hover:opacity-95"
            >
              Bookings
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 bg-white/80 text-neutral-950 transition hover:bg-white md:hidden"
            aria-label="Abrir menú"
          >
            <span className="flex flex-col gap-1.5">
              <span className="block h-0.5 w-5 bg-current" />
              <span className="block h-0.5 w-5 bg-current" />
            </span>
          </button>
        </div>
      </header>

      {isOpen && (
        <div className="fixed inset-0 z-[100] bg-[#5b6c47] text-white md:hidden">
          <div className="flex h-full flex-col px-6 py-6">
            <div className="flex items-start justify-between gap-6">
              <div>
                <Link
                  href="/"
                  onClick={() => setIsOpen(false)}
                  className="block text-[2rem] font-black uppercase leading-none tracking-tight"
                >
                  ON
                  <br />
                  HAIR
                  <br />
                  CLUB
                </Link>
              </div>

              <div className="max-w-[150px] pt-1 text-right">
                <p className="text-[11px] font-semibold uppercase leading-tight tracking-[0.18em] text-white/90">
                  We’re here
                  <br />
                  to cut routine,
                  <br />
                  not just hair
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 transition hover:bg-white/10"
                aria-label="Cerrar menú"
              >
                <span className="text-2xl leading-none">×</span>
              </button>
            </div>

            <nav className="mt-10 flex-1">
              <ul className="space-y-1">
                {navItems.map((item) => {
                  const isExternalSection = item.href === "/reservar"

                  if (isExternalSection) {
                    return (
                      <li key={item.label} className="border-b border-white/25">
                        <a
                          href={business.booksyUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => setIsOpen(false)}
                          className="block py-3 text-[clamp(2rem,7vw,3.25rem)] font-black leading-none tracking-tight text-[#c6d8a8]"
                        >
                          {item.label}
                        </a>
                      </li>
                    )
                  }

                  return (
                    <li key={item.label} className="border-b border-white/25">
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="block py-3 text-[clamp(2rem,7vw,3.25rem)] font-black leading-none tracking-tight text-[#c6d8a8]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <div className="grid grid-cols-2 gap-6 pt-8 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90">
              <div className="space-y-1">
                <p>Sun, Mon</p>
                <p>Closed</p>
                <p>Tue, Wed, Thu</p>
                <p>10:00 – 20:00</p>
                <p>Fri, Sat</p>
                <p>10:00 – 14:00</p>
              </div>

              <div className="space-y-1 text-right">
                <p>{business.address}</p>
                <p>
                  {business.postalCode}, {business.city}
                </p>
                <p>{business.instagram}</p>
                <p>{business.phone}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}