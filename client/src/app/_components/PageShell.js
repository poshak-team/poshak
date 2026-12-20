"use client";

import { usePathname } from "next/navigation";

const authRoutes = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
];

export default function PageShell({ children, navbar, footer }) {
  const pathname = usePathname();

  const isAdminPage = pathname.startsWith("/admin");
  const isAuthPage = authRoutes.some((route) => pathname.startsWith(route));

  // Admin pages: no navbar, no footer
  if (isAdminPage) {
    return <main className="flex-1">{children}</main>;
  }

  return (
    <>
      {navbar}
      <main className={`flex-1 ${isAuthPage ? "" : "mt-10"}`}>{children}</main>
      {!isAuthPage && footer}
    </>
  );
}
