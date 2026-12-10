import Image from "next/image";
import Link from "next/link";
import React from "react";
import logo from "../../../public/assets/images/logo/poshak-logo.png";

const Logo = () => {
  return (
    <>
      {/* Logo */}
      <Link href="/" aria-label="Homepage">
        <Image src={logo} alt="Brand Logo" className="h-8 w-auto" priority />
      </Link>
    </>
  );
};

export default Logo;
