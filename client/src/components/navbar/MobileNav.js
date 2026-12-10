"use client";

import Link from "next/link";
import Image from "next/image";

import IconButton from "../ui/IconButton";
import { Menu } from "lucide-react";
import Logo from "../ui/Logo";

const MobileNav = ({ setOpenMenu }) => {
  return (
    <div className="flex items-center justify-between py-4 lg:hidden">
      {/* Open Mobile Menu */}
      <IconButton ariaLabel="Open menu" onClick={() => setOpenMenu(true)}>
        <Menu className="h-6 w-6" />
      </IconButton>

      {/* Logo */}
      <Logo />

      {/* Icons */}
      <div className="flex items-center gap-4"></div>
    </div>
  );
};

export default MobileNav;
