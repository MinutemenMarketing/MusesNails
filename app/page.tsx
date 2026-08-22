import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CTABanner from "@/components/CTABanner";
import ContactBlock from "@/components/ContactBlock";
import Reveal from "@/components/Reveal";
import ReviewCard from "@/components/ReviewCard";
import ServiceCard from "@/components/ServiceCard";
import { BUSINESS } from "@/lib/business";
import { FEATURED_SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Muses Nails · Nail Salon in Saint James, NY",
  description:
    "A clean, modern nail salon in Saint James, NY. Gel manicures, Gel-X extensions, dip powder, spa pedicures, and hand-painted nail art. Open Tue–Sat 10 AM–7 PM, Sun 10 AM–6 PM.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Muses Nails · Nail Salon in Saint James, NY",
    description:
      "Gel manicures, Gel-X, dip powder, spa pedicures, and custom nail art in a spotless Saint James studio.",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <>
      {/* Hero ------------------------------------------------------------- */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-12 md:grid-cols-[7fr_5fr] md:gap-16 md:px-8 md:pb-28 md:pt-20">
        <div>
          <p className="eyebrow enter">Nail salon · Saint James, NY</p>
          {/* Each line rises out of its own mask, staggered. CSS-only, so the
              opening sequence never waits on hydration. */}
          <h1 className="mt-6 font-display text-[2.75rem] leading-[1.06] text-espresso sm:text-6xl md:text-7xl">
            <span className="line-mask">
              <span style={{ "--d": "0.12s" } as React.CSSProperties}>
                Good nails take
              </span>
            </span>
            <span className="line-mask">
              <span
                className="italic text-gold-ink"
                style={{ "--d": "0.26s" } as React.CSSProperties}
              >
                their time.
              </span>
            </span>
          </h1>
          <div
            className="enter mt-10 flex flex-col gap-3 sm:flex-row"
            style={{ "--d": "0.5s" } as React.CSSProperties}
          >
            <Link
              href="/contact#book"
              className="btn group rounded-full bg-espresso px-8 py-4 text-center text-sm font-semibold text-ivory hover:bg-gold-ink"
            >
              Request an appointment
              <span
                aria-hidden="true"
                className="ml-2 inline-block transition-transform duration-500 ease-out group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
            <a
              href={BUSINESS.telHref}
              className="btn rounded-full border border-espresso px-8 py-4 text-center text-sm font-semibold text-espresso hover:border-gold-ink hover:text-gold-ink"
            >
              Call {BUSINESS.phoneDisplay}
            </a>
          </div>
          <p
            className="enter mt-6 text-xs tracking-wide text-walnut"
            style={{ "--d": "0.62s" } as React.CSSProperties}
          >
            Tue–Sat 10 AM–7 PM · Sun 10 AM–6 PM · Closed Monday
          </p>
        </div>
        <div
          className="arch-frame frame-in mx-auto w-full max-w-sm md:max-w-none"
          style={{ "--d": "0.2s" } as React.CSSProperties}
        >
          <div className="arch-img relative aspect-[4/5] bg-limestone">
            {/* TODO: replace with a real hero photo shot in the Muses studio. */}
            <Image
              src="/images/hero.jpg"
              alt="Nail technician finishing a gel manicure at Muses Nails"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 420px"
              className="tone object-cover"
            />
          </div>
        </div>
      </section>

      {/* Services preview -------------------------------------------------- */}
      <section aria-labelledby="services-heading" className="bg-parchment py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">The menu</p>
                <h2
                  id="services-heading"
                  className="mt-3 font-display text-3xl text-espresso md:text-4xl"
                >
                  What people book most
                </h2>
              </div>
              <Link
                href="/services"
                className="text-sm font-semibold text-gold-ink underline-offset-4 hover:underline"
              >
                Full menu &amp; pricing
              </Link>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_SERVICES.map((service, i) => (
              <Reveal key={service.title} className={i % 2 === 1 ? "lg:mt-10" : ""}>
                <ServiceCard {...service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Muses --------------------------------------------------------- */}
      <section aria-labelledby="standards-heading" className="py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[5fr_7fr] md:gap-16 md:px-8">
          <Reveal>
            <p className="eyebrow">Why Muses</p>
            <h2
              id="standards-heading"
              className="mt-3 font-display text-3xl leading-snug text-espresso md:text-4xl"
            >
              Clean enough that{" "}
              <span className="italic text-gold-ink">clients mention it.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-walnut">
              Studio policy, visible from your chair.
            </p>
            <div className="arch-frame mt-10 hidden max-w-xs md:block">
              <div className="arch-img relative aspect-[4/5] bg-limestone">
                {/* TODO: replace with a real interior photo of the studio. */}
                <Image
                  src="/images/studio.jpg"
                  alt="Inside the Muses Nails studio in Saint James"
                  fill
                  sizes="320px"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
          <div className="flex flex-col justify-center">
            {[
              {
                title: "Sterile by routine",
                body: "We sterilize metal implements between every client. Files, buffers, and basin liners are used once.",
              },
              {
                title: "Modern equipment",
                body: "Current lamps and systems, replaced before they wear out.",
              },
              {
                title: "Unhurried appointments",
                body: "Booked with time for cuticle work, shaping, and art.",
              },
            ].map((item) => (
              <Reveal
                key={item.title}
                className="border-t border-gold/40 py-7 first:border-t-0 md:first:border-t"
              >
                <h3 className="font-display text-xl text-espresso md:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-walnut md:text-base">
                  {item.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Review highlights -------------------------------------------------- */}
      <section aria-labelledby="reviews-heading" className="bg-blush/40 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="eyebrow">In their words</p>
            <h2
              id="reviews-heading"
              className="mt-3 max-w-xl font-display text-3xl text-espresso md:text-4xl"
            >
              Three words that keep showing up in reviews
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-10 md:grid-cols-3">
            <Reveal as="li">
              <ReviewCard
                word="Spotless."
                text="Fresh liners and sealed tools, every visit."
              />
            </Reveal>
            <Reveal as="li">
              <ReviewCard
                word="Meticulous."
                text="Clean cuticle work and even edges."
              />
            </Reveal>
            <Reveal as="li">
              <ReviewCard
                word="Custom."
                text="Your reference, painted by hand."
              />
            </Reveal>
          </ul>
          <Reveal className="mt-10">
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-gold-ink underline-offset-4 hover:underline"
            >
              Read our reviews on Google
            </a>
          </Reveal>
        </div>
      </section>

      {/* Gallery teaser ------------------------------------------------------ */}
      <section aria-labelledby="gallery-heading" className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">The work</p>
              <h2
                id="gallery-heading"
                className="mt-3 font-display text-3xl text-espresso md:text-4xl"
              >
                Recent sets from the studio
              </h2>
            </div>
            <Link
              href="/gallery"
              className="text-sm font-semibold text-gold-ink underline-offset-4 hover:underline"
            >
              See the full gallery
            </Link>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
            {[
              {
                src: "/images/gallery/g1.jpg",
                alt: "Square-oval set in lavender, white, and silver glitter",
                offset: false,
              },
              {
                src: "/images/gallery/g2.jpg",
                alt: "Almond red nails with hand-lettered white script",
                offset: true,
              },
              {
                src: "/images/gallery/g5.jpg",
                alt: "Rose pink manicure emerging from a pink milk bath",
                offset: false,
              },
            ].map((img, i) => (
              <Reveal
                key={img.src}
                className={`${img.offset ? "md:mt-12" : ""} ${i === 2 ? "hidden md:block" : ""}`}
              >
                <div className="arch-frame">
                  <div className="arch-img relative aspect-[4/5] bg-limestone">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 768px) 45vw, 340px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Location & hours ----------------------------------------------------- */}
      <section aria-labelledby="visit-heading" className="bg-parchment py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="eyebrow">Visit</p>
            <h2
              id="visit-heading"
              className="mt-3 font-display text-3xl text-espresso md:text-4xl"
            >
              On North Country Road in Saint James
            </h2>
          </Reveal>
          <Reveal className="mt-10">
            <ContactBlock />
          </Reveal>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
