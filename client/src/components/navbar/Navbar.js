"use client";

import { useEffect, useState } from "react";

import Container from "../ui/Container";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";
import MobileSidebar from "./MobileSidebar";

import useScrollDirection from "@/hooks/useScrollDirection";
import useBodyScrollLock from "@/hooks/useBodyScrollLock";
import useEscapeKey from "@/hooks/useEscapeKey";

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Prevent body scrolling when mobile sidebar is open
  useBodyScrollLock(openMenu);

  // Close menus when Escape key is pressed
  useEscapeKey(() => {
    setOpenMenu(false);
    setShowUserMenu(false);
  });

  // Detect scroll direction
  const showNavbar = useScrollDirection();

  // Close user menu when navbar is hidden
  useEffect(() => {
    if (!showNavbar) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShowUserMenu(false);
    }
  }, [showNavbar]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 z-40 w-full bg-[#F8EFE6] shadow-sm transition-transform duration-300 ${
          showNavbar ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <Container>
          <nav aria-label="Main navigation">
            <DesktopNav
              openMenu={openMenu}
              showUserMenu={showUserMenu}
              setShowUserMenu={setShowUserMenu}
            />
            <MobileNav setOpenMenu={setOpenMenu} />
          </nav>
        </Container>
      </header>

      <MobileSidebar openMenu={openMenu} setOpenMenu={setOpenMenu} />
    </>
  );
};

export default Navbar;
