"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import IconButton from "../ui/IconButton";
import { X } from "lucide-react";
import { navLinks } from "./navLinks";

import logo from "../../../public/assets/images/logo/poshak-logo.png";

const MobileSidebar = ({ openMenu, setOpenMenu }) => {
  const pathname = usePathname();

  const getNavClass = (path) => {
    const isActive = pathname === path;

    return `block rounded-md px-4 py-3 transition-colors duration-200 ${
      isActive
        ? "bg-surface border-light font-semibold text-primary"
        : "text-gray-700 hover:bg-gray-100 hover:text-primary"
    }`;
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        openMenu
          ? "bg-black/40 opacity-100 backdrop-blur-sm"
          : "pointer-events-none opacity-0"
      }`}
      onClick={() => setOpenMenu(false)}
      aria-hidden={!openMenu}
    >
      {/* Sidebar Panel */}
      <aside
        className={`h-full w-[70%] bg-[#F8EFE6] p-5 shadow-xl transition-transform duration-300 sm:w-[50%] md:w-[320px] ${
          openMenu ? "translate-x-0" : "-translate-x-full"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sidebar Header */}
        <div className="mb-6 flex items-center justify-between border-b pb-4">
          <Link
            href="/"
            onClick={() => setOpenMenu(false)}
            aria-label="Homepage"
          >
            <Image src={logo} alt="Brand Logo" className="h-8 w-auto" />
          </Link>

          <IconButton ariaLabel="Close menu" onClick={() => setOpenMenu(false)}>
            <X className="h-6 w-6" />
          </IconButton>
        </div>

        {/* Mobile Navigation Links */}
        <ul className="space-y-2 p-4">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                href={link.path}
                onClick={() => setOpenMenu(false)}
                className={getNavClass(link.path)}
                aria-current={pathname === link.path ? "page" : undefined}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
};

export default MobileSidebar;
