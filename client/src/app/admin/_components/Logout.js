"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function Logout({ onOpen }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  function openDialog() {
    onOpen?.(); // e.g. close the mobile sidebar
    setOpen(true);
  }

  function handleLogout() {
    // TODO: call your logout API / clear the auth cookie here
    setOpen(false);
    router.replace("/admin/login");
  }

  return (
    <>
      {/* Sidebar item */}
      <button
        type="button"
        onClick={openDialog}
        className="flex w-full cursor-pointer items-center gap-2.5 rounded-[10px] p-2.5 transition-colors hover:bg-[#DDD0C3]"
      >
        <Image
          src={"/icons/admin/log out.svg"}
          alt=""
          height={20}
          width={20}
          className="size-5 shrink-0"
        />
        <span className="text-center font-['Inter'] text-[16px] not-italic font-medium leading-[150%]">
          Log out
        </span>
      </button>

      {/* Dialog: rendered on <body> so the sidebar can't clip or offset it */}
      {open &&
        createPortal(
          <div
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-100 flex items-center justify-center bg-[#F9F6F1] px-4"
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="logout-title"
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-208.75 flex-col items-center rounded-xl border border-[#EDE3D8] bg-white px-4 pb-9.75 pt-12.75 font-['Inter'] sm:px-5"
            >
              {/* Close (X) */}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="absolute right-4.5 top-2.25 cursor-pointer text-black"
              >
                <Image
                  src={"/icons/admin/cross.svg"}
                  alt=""
                  height={20}
                  width={20}
                  className="size-5 shrink-0"
                />
              </button>

              <Image
                src={"/icons/admin/log out.svg"}
                alt=""
                height={20}
                width={20}
                className="size-6 text-black"
              />

              <h2
                id="logout-title"
                className="mt-3.75 text-base font-semibold leading-5 text-black"
              >
                Log out
              </h2>

              <p className="mt-3.75 text-center text-base leading-6 text-black">
                Are you sure you want to logout of your account?
              </p>

              <div className="mt-4.5 grid w-full grid-cols-2 gap-3 sm:gap-9.5">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="h-11.5 cursor-pointer rounded-lg border border-[#E4DAD0] bg-white text-sm font-medium text-[#7B502E] transition-colors hover:bg-[#F9F6F1]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="h-11.5 cursor-pointer rounded-lg border border-[#7B502E] bg-[#8B5A2B] text-sm font-medium text-white transition-opacity hover:opacity-90"
                >
                  Yes, Log out
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
