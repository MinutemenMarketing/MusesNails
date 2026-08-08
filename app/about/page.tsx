import type { Metadata } from "next";
import Image from "next/image";
import CTABanner from "@/components/CTABanner";
import Reveal from "@/components/Reveal";
import { TEAM } from "@/lib/business";

export const metadata: Metadata = {
  title: "About the Studio · Standards, Sanitation & Team",
  description:
    "Muses Nails is a clean, modern nail studio in Saint James, NY. Sterilized tools, single-use files, fresh pedicure liners, and technicians who take their time.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Muses Nails · Saint James, NY",
    description:
      "The standards behind a Saint James nail studio that gets reviewed for its cleanliness and detail.",
    url: "/about",
  },
};

const STANDARDS = [
  {
    title: "Sterilized metal tools",
    body: "Scrubbed, sealed, sterilized between clients. Yours is opened at your chair.",
  },
  {
    title: "Single-use everything else",
    body: "Files, buffers, and basin liners are thrown out after one client.",
  },
  {
    title: "Modern equipment",
    body: "Lamps and systems serviced on schedule, replaced when they wear.",
  },
  {
    title: "Time built into every booking",
    body: "Appointments spaced so detail work gets the minutes it takes.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Story ---------------------------------------------------------------- */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-12 md:grid-cols-[6fr_5fr] md:gap-20 md:px-8 md:pt-20">
        <div>
          <p className="eyebrow">About the studio</p>
          <h1 className="mt-4 font-display text-4xl leading-[1.1] text-espresso md:text-5xl">
            The studio <span className="italic text-gold-ink">behind the name.</span>
          </h1>
          <div className="mt-6 max-w-xl text-base leading-relaxed text-walnut">
            <p>
              A nail studio on North Country Road in Saint James, serving
              Smithtown, Stony Brook, and Nesconset. We prep, shape, and paint
              every set by hand.
            </p>
          </div>
        </div>
        <Reveal>
          <div className="arch-frame mx-auto w-full max-w-sm">
            <div className="arch-img relative aspect-[4/5] bg-limestone">
              {/* TODO: replace with a real photo of the studio interior. */}
              <Image
                src="/images/studio.jpg"
                alt="The Muses Nails studio interior in Saint James, NY"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 400px"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* Standards -------------------------------------------------------------- */}
      <section aria-labelledby="standards-heading" className="bg-espresso py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="eyebrow !text-gold-pale">The standards</p>
            <h2
              id="standards-heading"
              className="mt-3 max-w-2xl font-display text-3xl leading-snug text-ivory md:text-4xl"
            >
              Cleanliness is what our reviews mention first.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {STANDARDS.map((standard) => (
              <Reveal key={standard.title}>
                <span className="hairline w-10" aria-hidden="true" />
                <h3 className="mt-5 font-display text-xl text-ivory md:text-2xl">
                  {standard.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/75 md:text-base">
                  {standard.body}
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14">
            <p className="max-w-md text-sm italic leading-relaxed text-gold-pale">
              If your appointment falls short of this page, tell us before you
              pay and we will make it right.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Team ---------------------------------------------------------------- */}
      <section aria-labelledby="team-heading" className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="eyebrow">The artists</p>
            <h2 id="team-heading" className="mt-3 font-display text-3xl text-espresso md:text-4xl">
              Ask for someone by name
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-walnut">
              Ask for anyone below when you book.
            </p>
          </Reveal>
          <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((tech, i) => (
              <Reveal as="li" key={tech.name} className={i === 1 ? "lg:mt-10" : ""}>
                <div className="arch-frame">
                  <div className="arch-img relative aspect-[4/5] bg-limestone">
                    {/* TODO: replace with real technician headshots. */}
                    <Image
                      src={tech.image}
                      alt={`${tech.name}, ${tech.role} at Muses Nails`}
                      fill
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 340px"
                      className="object-cover"
                    />
                  </div>
                </div>
                <h3 className="mt-6 font-display text-xl text-espresso">{tech.name}</h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-eyebrow text-gold-ink">
                  {tech.role}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-walnut">
                  {tech.specialty}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CTABanner
        heading="Come look at the room."
        body="Book a first appointment, or walk in and look around."
      />
    </>
  );
}
