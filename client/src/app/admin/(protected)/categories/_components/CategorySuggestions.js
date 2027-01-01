"use client";

import Image from "next/image";

export default function CategorySuggestions({ items, onSelect, onClose }) {
  return (
    <>
      <div onClick={onClose} className="fixed inset-0 z-10" />

      <div className="absolute left-0 top-full z-20 mt-2 w-full max-w-155 overflow-hidden rounded-2xl border border-[#E6DCCB] bg-white font-['Inter'] shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
        {/* Header */}
        <div className="flex h-12.5 items-center justify-between bg-[#F2ECE1] px-4">
          <p className="text-sm font-semibold text-[#3B2414]">
            Category suggestions
          </p>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer text-xs font-semibold text-[#3B2414] transition-opacity hover:opacity-70"
          >
            Close
          </button>
        </div>

        {/* List */}
        {items.length === 0 ? (
          <p className="px-4 py-6 text-center text-xs text-[#6B5B4A]">
            No categories found
          </p>
        ) : (
          <ul className="px-4">
            {items.map((c) => (
              <li
                key={c.id}
                className="border-b border-[#EADFD0] last:border-b-0"
              >
                <button
                  type="button"
                  onClick={() => onSelect(c)}
                  className="flex w-full cursor-pointer items-center gap-3 py-3 text-left transition-colors hover:bg-[#FBF8F3]"
                >
                  <Image
                    src={c.img}
                    alt=""
                    height={20}
                    width={20}
                    className="size-9 shrink-0 rounded-md object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[#1A1A1A]">
                      {c.name}
                    </p>
                    <p className="text-xs text-[#6B6B6B]">{c.count} products</p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs ${
                      c.active
                        ? "bg-[#E5EDDF] text-[#3B6443]"
                        : "bg-[#F5DCD8] text-[#CB2222]"
                    }`}
                  >
                    {c.active ? "Active" : "Inactive"}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
