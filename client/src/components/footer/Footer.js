import Link from "next/link";
import Image from "next/image";
import Container from "../ui/Container";
import FooterColumn from "./FooterColumn";
import { footerLinks } from "./footerLinks";

import footer_logo from "../../../public/assets/images/logo/footer-logo.svg";

const Footer = () => {
  return (
    <footer className="w-full border-t border-stone-200 bg-[#FAF6F1] text-neutral-900">
      <Container>
        {/* Top 4-Column Navigation */}
        <nav
          aria-label="Footer Navigation"
          className="grid grid-cols-1 gap-8 py-12 px-4 sm:px-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:py-16"
        >
          {footerLinks.map((section) => (
            <FooterColumn key={section.title} section={section} />
          ))}
        </nav>

      </Container>
        {/* Bottom Divider & Brand */}
        <div className="flex flex-col items-center justify-center border-t border-stone-300/80 py-8 text-center">
          <Link href="/" aria-label="Poshak Home" className="mb-3 inline-block">
            <Image
              src={footer_logo}
              alt="POSHAK"
              width={140}
              height={64}
              className="h-14 w-auto object-contain sm:h-16"
            />
          </Link>

          <p className="text-xs text-neutral-700 sm:text-sm">
            © 2026 POSHAK | All rights reserved
          </p>
        </div>
    </footer>
  );
};

export default Footer;
