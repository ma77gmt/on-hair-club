import { business } from "../../data/business"

export function StickyBookingBar() {
  return (
    <div className="fixed bottom-4 left-4 right-4 z-40 md:hidden">
      <a
        href={business.booksyUrl}
        target="_blank"
        rel="noreferrer"
        className="flex w-full items-center justify-center rounded-full bg-neutral-950 px-6 py-4 text-sm font-semibold uppercase tracking-wide text-white soft-shadow"
      >
        Reservar en Booksy
      </a>
    </div>
  )
}