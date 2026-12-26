"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navLinks } from "./navLinks";
import Button from "../ui/Button";
import SearchBar from "../ui/SearchBar";
import Logo from "../ui/Logo";
import CartButton from "../ui/CartButton";

const DesktopNav = ({ showUserMenu, setShowUserMenu }) => {
  const pathname = usePathname();

  const getNavClass = (path) =>
    `inline-flex items-center justify-center gap-2.5
   px-1 py-1.5 text-sm font-medium rounded-[0.625rem]
   transition-colors duration-200
   ${
     pathname === path
       ? "border border-[#818181] bg-white text-black"
       : "border border-transparent bg-transparent text-gray-600 hover:text-black"
   }`;

  return (
    <div className="hidden items-center justify-between py-4 lg:flex">
      {/* Logo */}
      <Logo />

      {/* Navigation */}
      <ul className="flex gap-10">
        {navLinks.map((link) => (
          <li key={link.name}>
            <Link href={link.path} className={getNavClass(link.path)}>
              {link.name}
            </Link>
          </li>
        ))}
        <CartButton />
      </ul>

      <SearchBar />

      <Link href={"/login"}>
        <Button>Login</Button>
      </Link>
    </div>
  );
};

export default DesktopNav;
