"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import AddCategoryModal from "./_components/AddCategoryModal";
import CategorySuggestions from "./_components/CategorySuggestions";

const PAGE_SIZE = 6;

const initialCategories = [
  {
    id: 1,
    name: "T-shirts",
    img: "/assets/images/categories/cat-mens.png",
    count: 24,
    active: true,
  },
  {
    id: 2,
    name: "T-shirts",
    img: "/assets/images/admin/categories/Tshirt.jpg",
    count: 24,
    active: true,
  },
  {
    id: 3,
    name: "shirts",
    img: "/assets/images/admin/categories/Tshirt2.jpg",
    count: 18,
    active: true,
  },
  {
    id: 4,
    name: "Pants",
    img: "/assets/images/admin/categories/jeans.png",
    count: 12,
    active: true,
  },
  {
    id: 5,
    name: "Bags",
    img: "/assets/images/admin/categories/bag.jpg",
    count: 20,
    active: true,
  },
  {
    id: 6,
    name: "Hoodie",
    img: "/assets/images/admin/categories/hoodie.jpg",
    count: 24,
    active: false,
  },
];

export default function CategoriesPage() {
  const [categories, setCategories] = useState(initialCategories);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [showAdd, setShowAdd] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filtered = categories.filter((c) =>
    c.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const start = (current - 1) * PAGE_SIZE;
  const rows = filtered.slice(start, start + PAGE_SIZE);

  const from = filtered.length === 0 ? 0 : start + 1;
  const to = start + rows.length;
  const q = search.trim().toLowerCase();

  const suggestions = categories
    .filter((c) => {
      const name = c.name.toLowerCase();
      const status = c.active ? "active" : "inactive";
      return name.includes(q) || status.startsWith(q);
    })
    // names that start with the text come first
    .sort((a, b) => {
      const aStarts = a.name.toLowerCase().startsWith(q) ? 0 : 1;
      const bStarts = b.name.toLowerCase().startsWith(q) ? 0 : 1;
      return aStarts - bStarts;
    })
    // one row per name (e.g. two "Pants" entries show once)
    .filter(
      (c, i, arr) =>
        arr.findIndex((x) => x.name.toLowerCase() === c.name.toLowerCase()) ===
        i,
    )
    .slice(0, 5);

  function deleteCategory(id) {
    // delete API
    setCategories((prev) => prev.filter((c) => c.id !== id));
  }

  function addCategory(category) {
    setCategories((prev) => [{ id: Date.now(), ...category }, ...prev]);
    setPage(1);
    setShowAdd(false);
  }

  return (
    <div className="font-['Inter'] text-black">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <Image
            src={"/icons/admin/category.svg"}
            alt=""
            height={20}
            width={20}
            className="size-10.25 shrink-0"
          />
          <div>
            <h1 className="font-['Playfair_Display'] text-[32px] leading-[1.1]">
              Category
            </h1>
            <p className="mt-1 text-xs">
              Manage product categories and keep your store organized
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowAdd(true)}
          className="flex h-10.75 cursor-pointer items-center gap-5 rounded-lg bg-[#7B502E] px-7 font-['Inter'] text-[14px] font-medium text-white shadow-sm transition-opacity hover:opacity-90"
        >
          <Image
            src={"/icons/admin/plus.svg"}
            alt=""
            height={20}
            width={20}
            className="size-6"
          />
          Add Category
        </button>
      </div>

      {/* Search */}
      <div className="relative mt-6 w-full sm:w-136.25">
        <label className="relative z-20 flex h-9.25 w-full items-center gap-2.5 rounded-[10px] border border-[#454545] px-3 focus-within:border-[#7B502E] focus-within:ring-2 focus-within:ring-[#7B502E]/25">
          <Image
            src={"/icons/admin/Search.svg"}
            alt=""
            height={20}
            width={20}
            className="size-5 shrink-0"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            placeholder="Search categories ..."
            className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-black"
          />
        </label>

        {showSuggestions && (
          <CategorySuggestions
            items={suggestions}
            onClose={() => setShowSuggestions(false)}
            onSelect={(c) => {
              setSearch(c.name);
              setPage(1);
              setShowSuggestions(false);
            }}
          />
        )}
      </div>

      {/* Table card */}
      <div className="mt-6 overflow-hidden rounded-[10px] border border-[#DDD4C8]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-175 table-fixed border-collapse">
            <colgroup>
              <col style={{ width: "30%" }} />
              <col style={{ width: "14.5%" }} />
              <col style={{ width: "26%" }} />
              <col style={{ width: "29.5%" }} />
            </colgroup>

            <thead>
              <tr className="h-10.5 bg-[#EFE9DF]">
                <th className="pl-13 text-left text-[13px] font-medium text-black">
                  Categories
                </th>
                <th className="text-center text-[13px] font-medium text-black">
                  Products
                </th>
                <th className="text-center text-[13px] font-medium text-black">
                  Status
                </th>
                <th className="text-center text-[13px] font-medium text-black">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {rows.length === 0 && (
                <tr className="h-31 border-t border-[#DDD4C8]">
                  <td colSpan={4} className="text-center text-[13px]">
                    No categories found
                  </td>
                </tr>
              )}

              {rows.map((c) => (
                <tr key={c.id} className="h-31 border-t border-[#DDD4C8]">
                  <td className="pl-12.5">
                    <div className="flex items-center gap-4">
                      <Image
                        src={c.img}
                        alt={c.name}
                        width={84}
                        height={80}
                        className="h-20 w-21 shrink-0 rounded-lg object-cover"
                      />
                      <span className="text-[13px]">{c.name}</span>
                    </div>
                  </td>

                  <td className="text-center text-[13px]">{c.count}</td>

                  <td className="text-center">
                    <span
                      className={`inline-flex h-10 min-w-22 items-center justify-center rounded-full px-5 text-[14px] font-medium leading-[150%] ${
                        c.active
                          ? "bg-[#E5EDDF] text-[#3B6443]"
                          : "bg-[#F5DCD8] text-[#CB2222]"
                      }`}
                    >
                      {c.active ? "Active" : "Inactive"}
                    </span>
                  </td>

                  <td>
                    <div className="flex items-center justify-center gap-2.5">
                      <Link
                        href={`/admin/categories/${c.id}/edit`}
                        aria-label={`Edit ${c.name}`}
                        className={
                          "flex size-8.5 cursor-pointer items-center justify-center rounded-lg bg-[#E5D9CA] transition duration-200 hover:scale-110 active:scale-95 hover:bg-[#D9C9B6]"
                        }
                      >
                        <Image
                          src={"/icons/admin/edit.svg"}
                          alt=""
                          height={20}
                          width={20}
                          className="size-4.5 text-black"
                        />
                      </Link>
                      <button
                        type="button"
                        onClick={() => deleteCategory(c.id)}
                        aria-label={`Delete ${c.name}`}
                        className={
                          "flex size-8.5 cursor-pointer items-center justify-center rounded-lg bg-[#E5D9CA] transition duration-200 hover:scale-110 active:scale-95 hover:bg-[#F5C9C9]"
                        }
                      >
                        <Image
                          src={"/icons/admin/delete.svg"}
                          alt=""
                          height={20}
                          width={20}
                          className="size-4.5 text-[#E04848]"
                        />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer: count + pagination */}
        <div className="flex h-23.75 flex-wrap items-center justify-between gap-4 border-t border-[#DDD4C8] px-8 sm:px-10">
          <p className="text-xs">
            Showing {from}–{to} of {filtered.length}
          </p>

          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => setPage(Math.max(1, current - 1))}
              disabled={current === 1}
              aria-label="Previous page"
              className="cursor-pointer transition-transform hover:scale-110 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:scale-100"
            >
              <Image
                src={"/icons/admin/left.svg"}
                alt=""
                height={20}
                width={20}
                className="size-6 shrink-0"
              />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                className={`h-7.25 min-w-7.75 cursor-pointer rounded-lg text-[11px] transition-colors ${
                  n === current
                    ? "bg-[#4B2E15] text-white"
                    : "hover:bg-[#E5D9CB]"
                }`}
              >
                {n}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setPage(Math.min(totalPages, current + 1))}
              disabled={current === totalPages}
              aria-label="Next page"
              className="cursor-pointer transition-transform hover:scale-110 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:scale-100"
            >
              <Image
                src={"/icons/admin/right.svg"}
                alt=""
                height={20}
                width={20}
                className="size-6 shrink-0"
              />
            </button>
          </div>
        </div>
      </div>
      {showAdd && (
        <AddCategoryModal
          onClose={() => setShowAdd(false)}
          onAdd={addCategory}
        />
      )}
    </div>
  );
}
