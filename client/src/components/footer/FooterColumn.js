import Link from "next/link";

const linkClass =
  "text-sm text-neutral-800 transition-colors duration-200 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 rounded-sm";

const FooterColumn = ({ section }) => {
  return (
    <div>
      {/* Section Title */}
      <h2 className="mb-4 text-xs font-semibold tracking-wider text-neutral-950 uppercase sm:text-sm">
        {section.title}
      </h2>

      {/* 1. Standard Links */}
      {section.type === "links" && (
        <ul className="space-y-2.5">
          {section.links.map((link) => (
            <li key={link.name}>
              <Link href={link.path} className={linkClass}>
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      )}

      {/* 2. Store Locations */}
      {section.type === "stores" && (
        <ul className="space-y-4">
          {section.stores.map((store) => (
            <li key={store.name}>
              <p className="text-xs font-semibold tracking-wide text-neutral-900 uppercase">
                {store.name}
              </p>
              <p className="mt-0.5 text-sm text-neutral-700">{store.address}</p>
            </li>
          ))}
        </ul>
      )}

      {/* 3. Contact & Socials */}
      {section.type === "contact" && (
        <div className="space-y-3.5 text-sm">
          <div>
            <p className="text-neutral-700">Call us</p>
            <a
              href={`tel:${section.phone.replace(/\s+/g, "")}`}
              className="font-medium text-neutral-900 hover:underline"
            >
              {section.phone}
            </a>
          </div>

          <div>
            <p className="text-neutral-700">E-mail</p>
            <a
              href={`mailto:${section.email}`}
              className="break-all font-medium text-neutral-900 hover:underline"
            >
              {section.email}
            </a>
          </div>

          <ul className="space-y-2 pt-1">
            {section.socials.map((social) => (
              <li key={social.name}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {social.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default FooterColumn;
