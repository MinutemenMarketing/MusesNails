import { BUSINESS, FULL_ADDRESS, HOURS } from "@/lib/business";

// Location, hours, and contact facts. Used on Home and Contact.
export default function ContactBlock() {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <div>
        <h3 className="eyebrow">Find us</h3>
        <address className="mt-3 text-base not-italic leading-relaxed text-espresso">
          {FULL_ADDRESS}
        </address>
        <p className="mt-2 text-sm leading-relaxed text-walnut">
          On North Country Road (25A). Park outside the door.
          {/* TODO: confirm parking details with the salon. */}
        </p>
        <a
          href={BUSINESS.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-sm font-semibold text-gold-ink underline-offset-4 hover:underline"
        >
          Get directions
        </a>
      </div>
      <div>
        <h3 className="eyebrow">Hours</h3>
        <dl className="mt-3 space-y-2 text-sm">
          {HOURS.map((h) => (
            <div key={h.days} className="flex justify-between gap-6 border-b border-espresso/10 pb-2">
              <dt className="text-walnut">{h.days}</dt>
              <dd className={h.closed ? "text-walnut" : "font-medium text-espresso"}>
                {h.hours}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-walnut">
          Call or text{" "}
          <a
            href={BUSINESS.telHref}
            className="font-semibold text-espresso underline-offset-4 hover:underline"
          >
            {BUSINESS.phoneDisplay}
          </a>
        </p>
      </div>
    </div>
  );
}
