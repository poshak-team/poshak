"use client";

import { usePathname } from "next/navigation";

const authRoutes = ["/login", "/register", "/forgot-password", "/reset-password"];

export default function PageShell({ children, footer }) {
  const pathname = usePathname();
  const isAuthPage = authRoutes.includes(pathname);

  return (
    <>
      <main className={`flex-1 ${isAuthPage ? "" : "mt-10"}`}>{children}</main>
      {!isAuthPage && footer}
    </>
  );
}