import { testimonials } from "../../data/testimonials"

export function TestimonialsSection() {
  const featured = testimonials[0]
  const rest = testimonials.slice(1)

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#54582f]">
              Voices from the club
            </p>

            <h2 className="mt-5 text-[clamp(2.3rem,5vw,4.2rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-neutral-950">
              What clients say
            </h2>
          </div>

          <div className="rounded-[2rem] border border-neutral-200 bg-[#54582f] p-10 text-white soft-shadow">
            <p className="text-2xl font-semibold leading-relaxed sm:text-3xl">
              “{featured.text}”
            </p>

            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
              {featured.name}
            </p>
          </div>
        </div>

        {rest.length > 0 && (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {rest.map((testimonial) => (
              <article
                key={testimonial.name}
                className="rounded-[2rem] border border-neutral-200 bg-[#f7f7f2] p-8"
              >
                <p className="text-lg leading-8 text-neutral-800">
                  “{testimonial.text}”
                </p>

                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-[#54582f]">
                  {testimonial.name}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}