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
      className="group block transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="arch-frame">
        <div className="arch-img relative aspect-[4/5] bg-limestone">
          <Image
            src={image}
            alt={alt}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 280px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      </div>
      <h3 className="mt-6 font-display text-xl text-espresso group-hover:text-gold-ink">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-walnut">{description}</p>
      <span className="mt-3 inline-block text-xs font-semibold uppercase tracking-eyebrow text-gold-ink">
        See details
      </span>
    </Link>
  );
}
