import type { Metadata } from "next";
import Link from "next/link";
import CTABanner from "@/components/CTABanner";
import Reveal from "@/components/Reveal";
import { BUSINESS } from "@/lib/business";
import { faqSchema } from "@/lib/schema";
import { FAQS, SERVICE_CATEGORIES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services & Pricing · Gel, Gel-X, Dip, Spa Pedicures",
  description:
    "Full service menu for Muses Nails in Saint James, NY: gel manicures, Gel-X extensions, dip powder, acrylics, spa pedicures with jasmine soak, nail art, and waxing.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services & Pricing · Muses Nails, Saint James NY",
    description:
      "Gel manicures, Gel-X, dip powder, acrylics, spa pedicures, nail art, and waxing in Saint James, NY.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-12 md:px-8 md:pt-20">
        <p className="eyebrow">Services &amp; pricing</p>
        <h1 className="mt-4 max-w-2xl font-display text-4xl leading-[1.1] text-espresso md:text-5xl">
          A short menu, done <span className="italic text-gold-ink">properly.</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-walnut">
          Starting prices. We quote extra length, shape, and custom art before
          we start.
        </p>

        <nav aria-label="Service categories" className="mt-10 flex flex-wrap gap-2">
          {SERVICE_CATEGORIES.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="btn rounded-full border border-espresso/20 px-5 py-2.5 text-sm font-medium text-espresso hover:border-gold-ink hover:text-gold-ink"
            >
              {cat.title}
            </a>
          ))}
        </nav>
      </section>

      {SERVICE_CATEGORIES.map((cat, i) => (
        <section
          key={cat.id}
          id={cat.id}
          aria-labelledby={`${cat.id}-heading`}
          className={`scroll-mt-24 py-16 md:py-20 ${i % 2 === 0 ? "bg-parchment" : ""}`}
        >
          <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[4fr_8fr] md:gap-16 md:px-8">
            <Reveal>
              <h2
                id={`${cat.id}-heading`}
                className="font-display text-3xl text-espresso md:text-4xl"
              >
                {cat.title}
              </h2>
              <span className="hairline mt-6 w-14" aria-hidden="true" />
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-walnut md:text-base">
                {cat.intro}
              </p>
            </Reveal>
            <Reveal>
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">{cat.title} pricing</caption>
                <thead className="sr-only">
                  <tr>
                    <th scope="col">Service</th>
                    <th scope="col">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {cat.items.map((item) => (
                    <tr
                      key={item.name}
                      className="group border-b border-espresso/10 align-top"
                    >
                      <th scope="row" className="py-5 pr-6 font-normal">
                        <span className="block font-display text-lg text-espresso transition-colors duration-500 group-hover:text-gold-ink">
                          {item.name}
                        </span>
                        {item.description && (
                          <span className="mt-1 block max-w-md text-sm leading-relaxed text-walnut">
                            {item.description}
                          </span>
                        )}
                      </th>
                      <td className="whitespace-nowrap py-5 text-right font-medium tabular-nums text-gold-ink">
                        {item.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="mx-auto max-w-6xl px-5 py-4 md:px-8">
        <p className="max-w-2xl text-xs leading-relaxed text-walnut">
          Prices vary with length, shape, and design. Gift cards in any amount.
          Questions? Call or text{" "}
          <a href={BUSINESS.telHref} className="font-semibold text-espresso underline-offset-4 hover:underline">
            {BUSINESS.phoneDisplay}
          </a>
          .
        </p>
      </section>

      {/* FAQ ---------------------------------------------------------------- */}
      <section aria-labelledby="faq-heading" className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="eyebrow">Before you book</p>
            <h2 id="faq-heading" className="mt-3 font-display text-3xl text-espresso md:text-4xl">
              Common questions
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-x-16 md:grid-cols-2">
            {FAQS.map((faq) => (
              <Reveal key={faq.question} className="border-t border-gold/40 py-6">
                <h3 className="font-display text-lg text-espresso md:text-xl">
                  {faq.question}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-walnut">
                  {faq.answer}
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10">
            <p className="text-sm text-walnut">
              <Link
                href="/contact"
                className="font-semibold text-gold-ink underline-offset-4 hover:underline"
              >
                Ask us anything else.
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <CTABanner
        heading="Book the service you want."
        body="Send a request with your day and technician, or call and we will find you a time."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema()) }}
      />
    </>
  );
}
