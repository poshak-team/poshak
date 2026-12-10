"use client";

import Link from "next/link";
import Image from "next/image";

import IconButton from "../ui/IconButton";
import { Menu } from "lucide-react";

import logo from "../../../public/assets/images/logo/poshak-logo.png";

const MobileNav = ({ setOpenMenu }) => {
  return (
    <div className="flex items-center justify-between py-4 lg:hidden">
      {/* Open Mobile Menu */}
      <IconButton ariaLabel="Open menu" onClick={() => setOpenMenu(true)}>
        <Menu className="h-6 w-6" />
      </IconButton>

      {/* Logo */}
      <Link href="/" aria-label="Homepage">
        <Image src={logo} alt="Brand Logo" className="h-8 w-auto" priority />
      </Link>

      {/* Icons */}
      <div className="flex items-center gap-4"></div>
    </div>
  );
};

export default MobileNav;
