"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const PAGE_SIZE = 8;

const base = [
  {
    name: "T-shirt",
    price: "NPR 2,500",
    variant: "M/Black",
    stock: 35,
    active: true,
  },
  {
    name: "Kurtha",
    price: "NPR 2,500",
    variant: "L/Black",
    stock: 35,
    active: true,
  },
  {
    name: "Hoodie",
    price: "NPR 2,500",
    variant: "S/Green",
    stock: 35,
    active: false,
  },
  {
    name: "Jeans",
    price: "NPR 2,500",
    variant: "M/Black",
    stock: 35,
    active: true,
  },
  {
    name: "Shirt",
    price: "NPR 2,500",
    variant: "M/Black",
    stock: 35,
    active: true,
  },
  {
    name: "Crop Top",
    price: "NPR 2,500",
    variant: "M/Black",
    stock: 35,
    active: false,
  },
];

// mock data, replace with your API later
const initialProducts = Array.from({ length: 40 }, (_, i) => ({
  ...base[i % base.length],
  id: i + 1,
  img: "/assets/images/Tshirt.png",
}));

const stats = [
  { label: "Total Products", value: 248, tone: "blue" },
  { label: "Active products", value: 232, tone: "blue" },
  { label: "Out of Stock", value: 16, tone: "red" },
];

const colWidths = [240, 144, 145, 95, 174, 163];
const headers = ["Product", "Price", "Variant", "Stock", "Status", "Action"];

const cell ="border border-[#989898] font-['Inter'] text-center text-[11px] font-medium text-black";

export default function ProductsPage() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);

  const filtered = products.filter((p) => {
    const matchesName = p.name
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    const matchesStatus =
      status === "all" || (status === "active" ? p.active : !p.active);
    return matchesName && matchesStatus;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const start = (current - 1) * PAGE_SIZE;
  const rows = filtered.slice(start, start + PAGE_SIZE);

  const from = filtered.length === 0 ? 0 : start + 1;
  const to = start + rows.length;

  function deleteProduct(id) {
    // TODO: call your delete API
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="font-['Inter'] text-black">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <Image
            src={"/icons/admin/category.svg"}
            alt="category svg"
            height={20}
            width={20}
            className="size-10.25 shrink-0"
          />
          <div>
            <h1 className="font-['Playfair_Display'] text-[32px] leading-[1.1]">
              Products
            </h1>
            <p className="mt-1 text-xs leading-normal">
              Manage product categories and update product stock
            </p>
          </div>
        </div>

        <Link
          href="/admin/products/new"
          className="flex h-10.75 items-center gap-4 rounded-lg bg-[#7B502E] px-6 text-[14px] font-medium text-white transition-opacity hover:opacity-90"
        >
          <Image
            src={"/icons/admin/plus.svg"}
            alt="plus svg"
            height={20}
            width={20}
            className="size-6 shrink-0"
          />
          Add Product
        </Link>
      </div>

      {/* Stat cards */}
      <div className="mt-8 flex flex-wrap justify-between gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="flex h-24 w-full items-center gap-4 rounded-sm bg-[#E5D9CA] px-4.5 sm:w-57.5"
          >
            <span
              className={`flex size-18 shrink-0 items-center justify-center rounded-full border ${
                s.tone === "red"
                  ? "border-[#F5A3AE] bg-[#FFC9CF] text-[#E5393A]"
                  : "border-[#B9C3DA] bg-[#D9DEE9] text-black"
              }`}
            >
              <Image
                src={"/icons/admin/Frame.svg"}
                alt="frame svg"
                height={20}
                width={20}
                className="size-10.5 shrink-0 mr-2"
              />
            </span>
            <div>
              <p className="text-xs font-medium leading-normal">{s.label}</p>
              <p className="text-[32px] font-semibold leading-[1.2]">
                {s.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-8">
        <label className="flex h-9 w-full items-center gap-2.5 rounded-[10px] border border-[#454545] px-3 sm:w-125.5">
          <Image
            src={"/icons/admin/Search.svg"}
            alt="search svg"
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
            }}
            placeholder="Search Any Products..."
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-black"
          />
        </label>

        <div className="relative w-full sm:w-57.75">
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            className="h-9 w-full cursor-pointer appearance-none rounded-[10px] border border-[#454545] bg-transparent px-3 pr-9 text-sm outline-none"
          >
            <option value="all">All Status Stock</option>
            <option value="active">Active</option>
            <option value="out">Out of stock</option>
          </select>
          <Image
            src={"/icons/admin/dropdown.svg"}
            alt=""
            height={20}
            width={20}
            className="pointer-events-none absolute right-3 top-1/2 size-5.5 -translate-y-1/2"
          />
        </div>
      </div>

      {/* Table */}
      <div className="mt-10 overflow-x-auto">
        <table className="w-full min-w-225 table-fixed border-collapse bg-white">
          <colgroup>
            {colWidths.map((w, i) => (
              <col key={i} style={{ width: `${(w / 961) * 100}%` }} />
            ))}
          </colgroup>
          <thead>
            <tr className="h-18">
              {headers.map((h) => (
                <th key={h} className={cell}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr className="h-18">
                <td colSpan={6} className={cell}>
                  No products found
                </td>
              </tr>
            )}

            {rows.map((p) => (
              <tr key={p.id} className="h-18">
                <td className="border border-[#989898] text-[11px] font-medium">
                  <div className="flex items-center gap-5 pl-9">
                    <Image
                      src={p.img}
                      alt={p.name}
                      width={46}
                      height={46}
                      className="size-11.5 object-cover"
                    />
                    <span>{p.name}</span>
                  </div>
                </td>
                <td className={cell}>{p.price}</td>
                <td className={cell}>{p.variant}</td>
                <td className={cell}>{p.stock}</td>
                <td className={cell}>
                  {p.active ? (
                    <span className="inline-flex h-5 items-center justify-center rounded-[10px] bg-[#D8EACF] px-2 text-[10px] font-medium text-[#0E630B]">
                      • Active
                    </span>
                  ) : (
                    <span className="inline-flex h-5 items-center justify-center whitespace-nowrap rounded-[10px] bg-[#F1B5C3] px-2 text-[10px] font-medium text-[#CB2222]">
                      • Out of stock
                    </span>
                  )}
                </td>
                <td className={cell}>
                  <div className="flex items-center justify-center gap-6">
                    <button
                      type="button"
                      onClick={() => deleteProduct(p.id)}
                      aria-label={`Delete ${p.name}`}
                      className="cursor-pointer rounded-md p-1 transition duration-200 hover:scale-110 hover:bg-[#cb2222]/10 active:scale-95"
                    >
                      <Image
                        src={"/icons/admin/delete-black.svg"}
                        alt=""
                        height={20}
                        width={20}
                        className="size-4.5"
                      />
                    </button>
                    <Link
                      href={`/admin/products/${p.id}/edit`}
                      aria-label={`Edit ${p.name}`}
                      className="cursor-pointer rounded-md p-1 transition duration-200 hover:scale-110 hover:bg-black/10 active:scale-95"
                    >
                      <Image
                        src={"/icons/admin/edit-2.svg"}
                        alt=""
                        height={20}
                        width={20}
                        className="size-4.5"
                      />
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer: count + pagination */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs">
          Showing {from}-{to} of {filtered.length}
        </p>

        <div className="flex items-center gap-3 sm:gap-5.25">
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
              className="size-6"
            />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPage(n)}
              className={`h-8 min-w-8 cursor-pointer rounded-lg text-xs transition-colors ${
                n === current ? "bg-[#4B2E15] text-white" : "hover:bg-[#E5D9CB]"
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
              className="size-6"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
