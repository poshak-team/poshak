"use client";

import { useState } from "react";
import AdminNavbar from "./AdminNavbar";
import Sidebar from "./Sidebar";


export default function AdminShell({ children }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <AdminNavbar onMenuClick={() => setOpen((prev) => !prev)} open={open} />
      <Sidebar open={open} onClose={() => setOpen(false)} />

      <main className="px-4 pb-10 pt-6 sm:px-6 lg:ml-48 lg:px-10 xl:pl-15 xl:pr-12 xl:pt-6">
        {children}
      </main>
    </div>
  );
}