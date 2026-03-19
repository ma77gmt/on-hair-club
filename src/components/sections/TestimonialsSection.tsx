import { testimonials } from "../../data/testimonials"

export function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-700">
          Opiniones
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          La confianza también se construye con resultados
        </h2>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <article
            key={testimonial.name}
            className="rounded-3xl border border-neutral-200 p-6"
          >
            <p className="leading-7 text-neutral-700">“{testimonial.text}”</p>
            <p className="mt-6 text-sm font-semibold text-neutral-900">
              {testimonial.name}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}