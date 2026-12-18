import Link from "next/link";

const TRAIL = [
  { label: "Home", href: "/" },
  { label: "Cart", href: "/cart" },
  { label: "Checkout", href: "/checkout" },
];

/* Server component: crawlable <nav> + <ol> breadcrumb. `current` is the active step. */
export default function CheckoutBreadcrumb({ current, trail = TRAIL }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[17px] leading-7 text-black">
      <ol className="flex flex-wrap items-center">
        {trail.map((step) => (
          <li key={step.href} className="flex items-center">
            <Link href={step.href} className="hover:underline">
              {step.label}
            </Link>
            <span aria-hidden="true" className="px-[6px]">
              /
            </span>
          </li>
        ))}
        <li aria-current="page" className="font-bold">
          {current}
        </li>
      </ol>
    </nav>
  );
}
