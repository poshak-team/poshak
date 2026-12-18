import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

function SectionHeading({
  title,
  subtitle,
  href,
  linkLabel = "View All",
  id,
  as: Tag = "h2",
  centered = false,
  className = "",
  titleClassName = "",
}) {
  if (!title) return null;

  return (
    <div
      className={cn(
        "mb-4 flex gap-4",
        centered
          ? "flex-col items-center justify-center text-center"
          : "items-start justify-between",
        className,
      )}
    >
      <div>
        <Tag
          id={id}
          className={cn(
            "font-playfair text-base font-medium tracking-tight text-ink-black sm:text-xl",
            titleClassName,
          )}
        >
          {title}
        </Tag>
        {subtitle && <p className="text-sm text-ink-dark">{subtitle}</p>}
      </div>

      {href && !centered && (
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
