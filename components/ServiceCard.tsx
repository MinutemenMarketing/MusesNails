import Image from "next/image";
import Link from "next/link";

export default function ServiceCard({
  title,
  description,
  image,
  alt,
  href,
}: {
  title: string;
  description: string;
  image: string;
  alt: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group block [transition:transform_0.7s_var(--ease-out-expo)] hover:-translate-y-1.5"
    >
      <div className="arch-frame">
        <div className="arch-img relative aspect-[4/5] bg-limestone">
          <Image
            src={image}
            alt={alt}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 280px"
            className="tone object-cover group-hover:scale-[1.04]"
          />
        </div>
      </div>
      <h3 className="mt-6 font-display text-xl text-espresso transition-colors duration-500 group-hover:text-gold-ink">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-walnut">{description}</p>
      <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-eyebrow text-gold-ink">
        See details
        <span
          aria-hidden="true"
          className="inline-block [transition:transform_0.5s_var(--ease-out-expo)] group-hover:translate-x-1"
        >
          →
        </span>
      </span>
    </Link>
  );
}
