import Link from "next/link";
import { ArrowRight } from "lucide-react";

function SectionHeading({ title, subtitle, href, linkLabel = "View All", id }) {
  if (!title) return null;

  return (
    <div className="mb-4 flex items-start justify-between gap-4">
      <div>
        <h2
          id={id}
          className="text-base font-medium font-playfair tracking-tight text-ink-black sm:text-xl"
        >
          {title}
        </h2>
        {subtitle && <p className="text-sm text-ink-dark">{subtitle}</p>}
      </div>

      {href && (
        <Link
          href={href}
          className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-ink-black transition-colors hover:text-[#8B5B2A]"
        >
          <span>{linkLabel}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      )}
    </div>
  );
}

export default SectionHeading;
