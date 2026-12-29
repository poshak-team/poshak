"use client";

import Image from "next/image";
import Link from "next/link";

const user = "Admin";

export default function AdminNavbar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-50 flex h-13 items-center justify-between bg-[#F8EFE6] px-4 shadow-[0_4px_2px_#00000040] lg:pl-11.75 lg:pr-15">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open menu"
          className="cursor-pointer text-black lg:hidden"
        >
          <svg
            className="size-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <Link href={"/admin/dashboard"} aria-label="Poshak admin home">
          <Image
            src="/assets/images/logo/footer-logo.svg"
            alt="POSHAK"
            width={97}
            height={48}
            className="h-12 w-auto object-contain"
          />
        </Link>
      </div>

      <div className="flex items-center gap-4 lg:gap-7.25">
        <label className="hidden h-9.25 w-65 items-center gap-1 rounded-[13px] border border-[#868686] p-2.5 md:flex">
          <Image
            src={"/icons/admin/Search.svg"}
            alt=""
            height={20}
            width={20}
            className="size-5"
          />
          <input
            type="search"
            placeholder="Search ..."
            className="min-w-0 flex-1 bg-transparent text-sm text-black outline-none placeholder:text-black"
          />
        </label>

        <Link
          href="/admin/notifications"
          aria-label="Notifications"
          className="text-black"
        >
          <Image
            src={"/icons/admin/Notification.svg"}
            alt=""
            height={20}
            width={20}
            className="size-6"
          />
        </Link>
        <Link
          href="/admin/settings"
          aria-label="Settings"
          className="text-black"
        >
          <Image
            src={"/icons/admin/Setting.svg"}
            alt=""
            height={20}
            width={20}
            className="size-6"
          />
        </Link>

        <button
          type="button"
          className="flex cursor-pointer items-center gap-1.25"
        >
          <Link href={"/admin/profile"} className="flex items-center gap-1.25">
            <span className="flex size-6 items-center justify-center rounded-full bg-[#4B2E2B] text-sm font-medium text-white">
              {user[0]}
            </span>
            <span className="text-xs font-medium leading-normal text-black">
              {user}
            </span>
          </Link>
          <svg
            className="h-[5.5px] w-[9.5px]"
            viewBox="0 0 10 6"
            fill="none"
            stroke="black"
            strokeWidth={1.3}
            aria-hidden="true"
          >
            <path d="m1 1 4 4 4-4" />
          </svg>
        </button>
      </div>
    </header>
  );
}
