"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import EmptyCartState from "./_components/EmptyCart";
import Checkout from "./_components/Checkout";
import RemoveFromCart from "./_components/RemoveFromCart";

const items = [
  {
    id: 1,
    img: "assets/images/Tshirt.png",
    name: "T-shirt",
    price: "NPR 2,500",
    variant: "M/Black",
    qty: 2,
    inStock: true,
  },
  {
    id: 2,
    img: "assets/images/Tshirt2.png",
    name: "T-shirt",
    price: "NPR 2,500",
    variant: "M/Black",
    qty: 2,
    inStock: false,
  },
  {
    id: 3,
    img: "assets/images/Hoodie.png",
    name: "Hoodie",
    price: "NPR 2,500",
    variant: "S/Red",
    qty: 1,
    inStock: true,
  },
  {
    id: 4,
    img: "assets/images/jeans1.png",
    name: "Jeans",
    price: "NPR 1,500",
    variant: "S/Blue",
    qty: 1,
    inStock: true,
  },
  {
    id: 5,
    img: "assets/images/jeans2.png",
    name: "Jeans",
    price: "NPR 2,500",
    variant: "S/Blue",
    qty: 1,
    inStock: true,
  },
  {
    id: 6,
    img: "assets/images/jeans3.png",
    name: "Jeans",
    price: "NPR 2,500",
    variant: "S/Blue",
    qty: 1,
    inStock: true,
  }, 
];

const CartPage = () => {
  const [selected, setSelected] = useState(items.map((item) => item.id));

  const allSelected = selected.length === items.length;
  const someSelected = selected.length > 0 && !allSelected;

  const handleSelectAll = (e) => {
    setSelected(e.target.checked ? items.map((item) => item.id) : []);
  };

  const handleSelectOne = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  //    const { increaseQuantity, decreaseQuantity } = useCartStore.getState();  ----> cartstore method pending//

  return (
    <main className="min-h-[calc(100dvh-64px)] w-full bg-[#f9f6f1] px-4 pb-6 my-8 pt-7.25 font-['Inter',sans-serif] text-black dark:bg-[#1a1613] dark:text-[#f2ebe3] md:px-6">
      <div className="mx-auto w-full max-w-7xl">
        {/* Breadcrumb */}
        <p className="text-[15px] leading-normal sm:text-[17px]">
          <Link href="/" className="hover:underline">
            Home
          </Link>{" "}
          / <span className="font-bold">Cart</span>
        </p>
        {items.length == 0 ? (
          <EmptyCartState />
        ) : (
          <div className="mt-7.5 flex flex-col gap-6 xl:flex-row xl:items-start xl:gap-5.25">
            {/* Cart list: cards on mobile/tablet, table on lg+ */}
            <div className="min-w-0 flex-1">
              <table className="block w-full lg:table lg:bg-white dark:lg:bg-[#241f1b]">
                <thead className="hidden lg:table-header-group">
                  <tr className="h-12.5 bg-[#e5d9cb] dark:bg-[#3a2f26]">
                    <th className="w-29.25 border border-[#6d6d6d] px-3 text-left text-[12px] font-normal dark:border-[#6b5e52]">
                      <span className="flex items-center gap-1.5">
                        <label className="flex cursor-pointer items-center gap-1.5">
                          <input
                            type="checkbox"
                            checked={allSelected}
                            onChange={handleSelectAll}
                            ref={(el) => {
                              if (el) el.indeterminate = someSelected;
                            }}
                            className="h-5 w-5 cursor-pointer accent-black dark:accent-[#f2ebe3]"
                          />
                          Select all
                        </label>
                      </span>
                    </th>
                    <th className="w-42.75 border border-[#6d6d6d] text-center text-[11px] font-medium dark:border-[#6b5e52]">
                      Product
                    </th>
                    <th className="w-37.5 border border-[#6d6d6d] text-center text-[12px] font-normal dark:border-[#6b5e52]">
                      Price
                    </th>
                    <th className="w-37.5 border border-[#6d6d6d] text-center text-[12px] font-normal dark:border-[#6b5e52]">
                      Variant
                    </th>
                    <th className="w-25 border border-[#6d6d6d] text-center text-[12px] font-normal dark:border-[#6b5e52]">
                      Qty
                    </th>
                    <th className="w-25.25 border border-[#6d6d6d] text-center text-[12px] font-normal dark:border-[#6b5e52]">
                      Status
                    </th>
                    <th className="w-41.25 border border-[#6d6d6d] text-center text-[12px] font-normal dark:border-[#6b5e52]">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="block lg:table-row-group">
                  {items.map((item) => (
                    <tr
                      key={item.id}
                      className="mb-3 grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-3 rounded-[10px] border border-[#989898] bg-white p-3 dark:border-[#4a4038] dark:bg-[#241f1b] lg:mb-0 lg:table-row lg:h-18.75 lg:rounded-none lg:border-0 lg:p-0"
                    >
                      {/* Checkbox */}
                      <td className="lg:table-cell lg:border lg:border-[#989898] lg:text-center dark:lg:border-[#4a4038]">
                        <input
                          type="checkbox"
                          checked={selected.includes(item.id)}
                          onChange={() => handleSelectOne(item.id)}
                          aria-label={`Select ${item.name}`}
                          className="h-5 w-5 cursor-pointer accent-black dark:accent-[#f2ebe3] lg:mx-auto lg:block"
                        />
                      </td>

                      {/* Product */}
                      <td className="lg:table-cell lg:border lg:border-[#989898] dark:lg:border-[#4a4038]">
                        <div className="flex items-center gap-3 lg:justify-center lg:gap-1">
                          <Image
                            src={
                              item.img
                                ? `/${item.img}`
                                : "/assets/images/placeholder.png"
                            }
                            alt={item.name}
                            className="h-12 w-12 object-cover"
                            height={60}
                            width={60}
                          />
                          <span className="text-[13px] font-medium lg:text-[11px]">
                            {item.name}
                          </span>
                        </div>
                      </td>

                      {/* Price */}
                      <td
                        data-label="Price"
                        className="col-span-2 flex items-center justify-between text-[13px] font-medium before:text-[12px] before:font-normal before:text-[#6d6d6d] before:content-[attr(data-label)] dark:before:text-[#b5a89b] lg:table-cell lg:border lg:border-[#989898] lg:text-center lg:text-[11px] lg:before:hidden dark:lg:border-[#4a4038]"
                      >
                        {item.price}
                      </td>

                      {/* Variant */}
                      <td
                        data-label="Variant"
                        className="col-span-2 flex items-center justify-between text-[13px] font-medium before:text-[12px] before:font-normal before:text-[#6d6d6d] before:content-[attr(data-label)] dark:before:text-[#b5a89b] lg:table-cell lg:border lg:border-[#989898] lg:text-center lg:text-[11px] lg:before:hidden dark:lg:border-[#4a4038]"
                      >
                        {item.variant}
                      </td>

                      {/* Qty */}
                      <td
                        data-label="Qty"
                        className="col-span-2 flex items-center justify-between before:text-[12px] before:font-normal before:text-[#6d6d6d] before:content-[attr(data-label)] dark:before:text-[#b5a89b] lg:table-cell lg:border lg:border-[#989898] lg:before:hidden dark:lg:border-[#4a4038]"
                      >
                        <div className="flex h-6.25 w-18.5 items-center justify-between rounded-[9px] border border-[#0000001f] bg-[#f0ede8] px-1.5 py-1.25 dark:border-white/15 dark:bg-[#3a332d] lg:mx-auto">
                          <button
                            type="button"
                            onClick={() => increaseQuantity(item)}
                            aria-label="Decrease quantity"
                            className="text-[16px] font-bold leading-none"
                          >
                            -
                          </button>
                          <span className="text-[16px] font-medium leading-none">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => decreaseQuantity(item)}
                            aria-label="Increase quantity"
                            className="text-[14px] font-bold leading-none"
                          >
                            +
                          </button>
                        </div>
                      </td>

                      {/* Status */}
                      <td
                        data-label="Status"
                        className="col-span-2 flex items-center justify-between before:text-[12px] before:font-normal before:text-[#6d6d6d] before:content-[attr(data-label)] dark:before:text-[#b5a89b] lg:table-cell lg:border lg:border-[#989898] lg:text-center lg:before:hidden dark:lg:border-[#4a4038]"
                      >
                        {item.inStock ? (
                          <span className="inline-flex h-5 items-center justify-center rounded-[10px] bg-[#d8eacf] px-2 text-[10px] font-medium text-black dark:bg-[#2f4a2a] dark:text-[#d8eacf]">
                            • Active
                          </span>
                        ) : (
                          <span className="inline-flex h-5 items-center justify-center whitespace-nowrap rounded-[10px] bg-[#f1b5c3] px-2 text-[10px] font-medium text-[#cb2222] dark:bg-[#5a2630] dark:text-[#f1b5c3]">
                            • Out of stock
                          </span>
                        )}
                      </td>

                      {/* Action */}
                      <td
                        data-label="Action"
                        className="col-span-2 flex items-center justify-between before:text-[12px] before:font-normal before:text-[#6d6d6d] before:content-[attr(data-label)] dark:before:text-[#b5a89b] lg:table-cell lg:border lg:border-[#989898] lg:before:hidden dark:lg:border-[#4a4038]"
                      >
                        <div className="flex items-center gap-4 lg:justify-center">
                          <RemoveFromCart />
                          <button type="button" aria-label="Edit item" className="cursor-pointer rounded-md p-1 transition duration-200 hover:scale-110 hover:bg-black/10 active:scale-95 dark:hover:bg-white/15">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="dark:stroke-[#f2ebe3]"
                              width="16"
                              height="16"
                              viewBox="0 0 16 16"
                              fill="none"
                            >
                              <path
                                d="M11.8093 4.86L9.80928 2.86C9.74761 2.7982 9.67435 2.74917 9.5937 2.71571C9.51305 2.68226 9.42659 2.66504 9.33928 2.66504C9.25197 2.66504 9.16551 2.68226 9.08487 2.71571C9.00422 2.74917 8.93096 2.7982 8.86928 2.86L1.52928 10.1933C1.46749 10.2556 1.41861 10.3295 1.38543 10.4107C1.35226 10.492 1.33544 10.5789 1.33595 10.6667V12.6667C1.33595 13.0333 1.63595 13.3333 2.00262 13.3333H4.00262C4.18262 13.3333 4.34928 13.26 4.47595 13.14L11.8093 5.80667C11.8711 5.74499 11.9201 5.67173 11.9536 5.59108C11.987 5.51044 12.0042 5.42398 12.0042 5.33667C12.0042 5.24936 11.987 5.1629 11.9536 5.08225C11.9201 5.0016 11.8711 4.92834 11.8093 4.86667V4.86ZM3.72928 12H2.66928V10.94L7.66928 5.94L8.72928 7L3.72928 12ZM9.66928 6.06L8.60928 5L9.33595 4.27333L10.3959 5.33334L9.66928 6.06ZM7.33595 12H14.6693V13.3333H7.33595V12Z"
                                fill="black"
                              />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Order Summary: full width on small screens, 305px on xl */}
            <aside className="w-full rounded-[15px] bg-[#e5d9cb] px-3.75 pb-7 pt-7 dark:bg-[#3a2f26] xl:w-76.25 xl:shrink-0">
              <h2 className="text-[21px] font-bold leading-6.25">
                Order Summary
              </h2>

              <div className="mt-8 flex flex-col gap-5.5 text-[14px] leading-4.25">
                <div className="flex items-center justify-between">
                  <span>Subtotal</span>
                  <span>Rs. 6,900</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>VAT (13%)</span>
                  <span>Rs. 897</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Shipping</span>
                  <span>Rs. 100</span>
                </div>
              </div>

              <div className="mt-7 border-t border-black/30 dark:border-white/30" />

              <div className="mt-6 flex items-center justify-between text-[19px] font-medium leading-5.75">
                <span>Total</span>
                <span>Rs. 7,897</span>
              </div>

              <Checkout />
            </aside>
          </div>
        )}
      </div>
    </main>
  );
};

export default CartPage;
