"use client";

import { useState } from "react";
import { BUSINESS, FORM_ENDPOINT, TEAM } from "@/lib/business";
import { SERVICE_CATEGORIES } from "@/lib/services";

const TIME_WINDOWS = [
  "Morning (10:00 AM – 12:00 PM)",
  "Midday (12:00 PM – 3:00 PM)",
  "Afternoon (3:00 PM – 5:00 PM)",
  "Evening (5:00 PM – 7:00 PM)",
] as const;

type Status = "idle" | "submitting" | "success" | "error";

const inputClasses =
  "mt-2 w-full rounded-lg border border-espresso/25 bg-ivory px-4 py-3 text-base text-espresso placeholder:text-walnut/60 focus:border-gold-ink";

export default function BookingForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("submitting");
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      // FormSubmit answers 200 with {success:"true"} on delivery, and 200 with
      // success false when this domain still needs its one-time activation, so
      // the status code alone is not enough to call this sent.
      const data = await response.json().catch(() => ({}));
      const sent = data?.success === "true" || data?.success === true;
      if (!sent) {
        // Surfaces "This form needs Activation" so the owner can tell a pending
        // activation apart from a genuine outage.
        console.warn("Booking form not delivered:", data?.message ?? data);
        throw new Error("Form endpoint did not confirm delivery");
      }
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-gold/40 bg-parchment p-8 text-center"
      >
        <p className="font-display text-2xl text-espresso">Request received.</p>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-walnut">
          We will call to confirm, usually within a few hours. Nothing is
          booked until you hear from us.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      action={FORM_ENDPOINT}
      method="POST"
      noValidate={false}
    >
      {/* FormSubmit control fields: email subject, table-formatted body, and a
          honeypot that real people never fill in. */}
      <input
        type="hidden"
        name="_subject"
        value="New appointment request from the Muses Nails website"
      />
      <input type="hidden" name="_template" value="table" />
      <input
        type="text"
        name="_honey"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-semibold text-espresso">
            Name <span aria-hidden="true" className="text-gold-ink">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="phone" className="text-sm font-semibold text-espresso">
            Phone <span aria-hidden="true" className="text-gold-ink">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className={inputClasses}
          />
          <p className="mt-1.5 text-xs text-walnut">
            We confirm every request by phone.
          </p>
        </div>
        <div>
          <label htmlFor="service" className="text-sm font-semibold text-espresso">
            Service <span aria-hidden="true" className="text-gold-ink">*</span>
          </label>
          <select id="service" name="service" required defaultValue="" className={inputClasses}>
            <option value="" disabled>
              Choose a service
            </option>
            {SERVICE_CATEGORIES.map((cat) => (
              <optgroup key={cat.id} label={cat.title}>
                {cat.items.map((item) => (
                  <option key={item.name} value={`${cat.title}: ${item.name}`}>
                    {item.name}
                  </option>
                ))}
              </optgroup>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </div>
        <div>
          <label htmlFor="technician" className="text-sm font-semibold text-espresso">
            Technician
          </label>
          <select
            id="technician"
            name="technician"
            defaultValue="No preference"
            className={inputClasses}
          >
            <option>No preference</option>
            {TEAM.map((tech) => (
              <option key={tech.name} value={tech.name}>
                {tech.name} · {tech.specialty}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="date" className="text-sm font-semibold text-espresso">
            Preferred date <span aria-hidden="true" className="text-gold-ink">*</span>
          </label>
          <input id="date" name="date" type="date" required className={inputClasses} />
          <p className="mt-1.5 text-xs text-walnut">We are closed Mondays.</p>
        </div>
        <div>
          <label htmlFor="time" className="text-sm font-semibold text-espresso">
            Preferred time <span aria-hidden="true" className="text-gold-ink">*</span>
          </label>
          <select id="time" name="time" required defaultValue="" className={inputClasses}>
            <option value="" disabled>
              Choose a window
            </option>
            {TIME_WINDOWS.map((window) => (
              <option key={window}>{window}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="notes" className="text-sm font-semibold text-espresso">
            Notes
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={3}
            placeholder="Nail art ideas, group bookings, anything we should know"
            className={inputClasses}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-7 w-full rounded-full bg-espresso px-8 py-4 text-sm font-semibold text-ivory transition-colors hover:bg-gold-ink disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Sending…" : "Send appointment request"}
      </button>

      <p aria-live="polite" className="mt-4 text-sm">
        {status === "error" && (
          <span className="text-[#9b1c2e]">
            The request did not go through. Call or text us instead at{" "}
            <a href={BUSINESS.telHref} className="font-semibold underline underline-offset-4">
              {BUSINESS.phoneDisplay}
            </a>
            .
          </span>
        )}
      </p>

      <p className="mt-2 text-xs leading-relaxed text-walnut">
        We call back to lock in your time.
      </p>
    </form>
  );
}
