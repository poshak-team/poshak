"use client";

import Logout from "./Logout";
import Image from "next/image";
import adminMenu from "@/constants/adminMenu";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Sidebar = ({ open = false, onClose = () => {} }) => {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile: click anywhere on this dark area to close the sidebar */}
      <div
        onClick={onClose}
        className={`fixed inset-0 top-13 z-30 bg-black/30 transition-opacity duration-200 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed bottom-0 left-0 top-13 z-40 w-46 transition-transform duration-200 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col bg-[#E9DFD5] px-1.5 py-2">
          <ul className="my-3 min-h-0 flex-1 overflow-y-auto">
            {adminMenu.map((item) => {
              const active = pathname.startsWith(item.route);
              return (
                <li key={item.label} className="my-2">
                  <Link
                    href={item.route}
                    onClick={onClose}
                    className={`flex w-full items-center gap-2.5 rounded-[10px] p-2.5 transition-colors ${
                      active ? "bg-[#F9F6F1]" : "hover:bg-[#DDD0C3]"
                    }`}
                  >
                    <Image src={item.icon} alt="" width={20} height={20} />
                    <span className="text-center text-[16px] not-italic font-medium leading-[150%]">
                      {item.label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <ul className="mb-2">
            <li>
              <Logout onOpen={onClose} />
            </li>
          </ul>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;