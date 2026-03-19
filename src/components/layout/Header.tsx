import Link from "next/link"
import { business } from "../../data/business"

const navItems = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/galeria", label: "Galería" },
  { href: "/sobre-nosotros", label: "Sobre nosotros" },
  { href: "/contacto", label: "Contacto" },
]

export function Header() {
  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-semibold tracking-tight">
          {business.name}
        </Link>

        <nav className="hidden gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-neutral-700 transition hover:text-black"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/reservar"
          className="rounded-full bg-black px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
        >
          Reservar cita
        </Link>
      </div>
    </header>
  )
} 