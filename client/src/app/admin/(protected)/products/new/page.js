"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const sizeOptions = ["S", "M", "L", "XL", "XXL"];
const defaultColors = ["#000000", "#FFFFFF", "#FF0A6B", "#1F2FFF", "#22D447"];
const statusOptions = [
  {
    value: "active",
    title: "Active",
    desc: "Product will be visible in your store",
  },
  {
    value: "draft",
    title: "Draft",
    desc: "save as draft, not visible to customers",
  },
  {
    value: "archived",
    title: "Archived",
    desc: "Product will be hidden from store",
  },
];

const card = "rounded-lg bg-white px-4 pb-8 pt-7 sm:px-9";
const cardTitle = "text-base font-semibold leading-normal text-black";
const label = "mb-1.5 block text-xs font-medium leading-normal text-black";
const field =
  "h-10.5 w-full rounded-[10px] border bg-transparent px-4 text-xs text-black outline-none placeholder:text-[#8d8d8d] focus:border-[#7B502E] focus:ring-2 focus:ring-[#7B502E]/25";
const dark = "border-[#454545]";
const light = "border-[#BDBDBD]";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

function PriceField({ id, name, text, className = "" }) {
  return (
    <div className={className}>
      <label htmlFor={id} className={label}>
        {text}
      </label>
      <div className="flex h-10.5 overflow-hidden rounded-[10px] border border-[#454545] focus-within:border-[#7B502E] focus-within:ring-2 focus-within:ring-[#7B502E]/25">
        <span className="flex w-14.5 shrink-0 items-center justify-center border-r  border-[#454545] text-[10px] font-medium text-black">
          NPR
        </span>
        <input
          id={id}
          name={name}
          type="number"
          min="0"
          className="min-w-0 flex-1 bg-transparent px-3 text-xs outline-none"
        />
      </div>
    </div>
  );
}

export default function AddProductPage() {
  const [sizes, setSizes] = useState([]);
  const [colors, setColors] = useState(
    defaultColors.map((value) => ({ value, selected: false })),
  );
  const [status, setStatus] = useState("active");
  const [featured, setFeatured] = useState(null); // { file, url }
  const [gallery, setGallery] = useState([]); // [{ id, file, url }]

  const colorInput = useRef(null);
  const featuredInput = useRef(null);
  const galleryInput = useRef(null);

  function toggleSize(size) {
    setSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size],
    );
  }

  function toggleColor(value) {
    setColors((prev) =>
      prev.map((c) =>
        c.value === value ? { ...c, selected: !c.selected } : c,
      ),
    );
  }

  function addColor(e) {
    const value = e.target.value.toUpperCase();
    setColors((prev) =>
      prev.some((c) => c.value === value)
        ? prev.map((c) => (c.value === value ? { ...c, selected: true } : c))
        : [...prev, { value, selected: true }],
    );
  }

  function pickFeatured(e) {
    const file = e.target.files?.[0];
    if (file) {
      if (featured) URL.revokeObjectURL(featured.url); // free the old preview
      setFeatured({ file, url: URL.createObjectURL(file) });
    }
    e.target.value = "";
  }

  function removeFeatured() {
    if (featured) URL.revokeObjectURL(featured.url);
    setFeatured(null);
  }

  function pickGallery(e) {
    const files = Array.from(e.target.files || []);
    setGallery((prev) => [
      ...prev,
      ...files.map((file) => ({
        id: `${file.name}-${file.size}-${Math.random()}`,
        file,
        url: URL.createObjectURL(file),
      })),
    ]);
    e.target.value = "";
  }

  function removeImage(id) {
    const img = gallery.find((g) => g.id === id);
    if (img) URL.revokeObjectURL(img.url);
    setGallery((prev) => prev.filter((g) => g.id !== id));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const payload = {
      ...data,
      sizes,
      colors: colors.filter((c) => c.selected).map((c) => c.value),
      status,
      featuredImage: featured?.file ?? null,
      images: gallery.map((g) => g.file),
    };
    // TODO: send `payload` to your API
    console.log(payload);
  }

  const slots = Math.max(4, gallery.length);

  return (
    <div className="font-['Inter'] text-black">
      <form id="add-product-form" onSubmit={handleSubmit}>
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <Link
              href="/admin/products"
              aria-label="Back to products"
              className="mt-2.5 rounded-md p-0.5 transition-transform hover:-translate-x-0.5"
            >
              <Image
                src={"/icons/admin/vector.svg"}
                alt=""
                height={20}
                width={20}
                className="height-[14px] width-[16px] mt-2"
              />
            </Link>
            <div>
              <h1 className="font-['Playfair_Display'] text-[32px] leading-[1.2]">
                Add Product
              </h1>
              <p className="mt-1 text-xs">
                Create a new product for your store
              </p>
            </div>
          </div>

          <button
            type="submit"
            className="flex h-11.25 cursor-pointer items-center gap-4 rounded-lg bg-[#7B502E] px-7 text-xs font-medium text-white shadow-sm transition-opacity hover:opacity-90"
          >
            <Image
              src={"/icons/admin/plus.svg"}
              alt=""
              height={20}
              width={20}
              className="size-6"
            />
            Add Product
          </button>
        </div>

        <div className="mx-auto mt-8 flex max-w-240 flex-col gap-8.5">
          {/* Basic Information */}
          <section className={card}>
            <h2 className={cardTitle}>Basic Information</h2>

            <label htmlFor="name" className={`${label} mt-3`}>
              Product Name
            </label>
            <input
              id="name"
              name="name"
              required
              placeholder="Enter product name"
              className={`${field} ${dark}`}
            />

            <label htmlFor="description" className={`${label} mt-4`}>
              Description
            </label>
            <textarea
              id="description"
              name="description"
              placeholder="Enter product description..."
              className={`${field} ${dark} h-27 resize-none py-3.5`}
            />

            <div className="mt-4 grid gap-4 sm:grid-cols-2 sm:gap-5">
              <div>
                <label htmlFor="category" className={label}>
                  Category
                </label>
                <div className="relative">
                  <select
                    id="category"
                    name="category"
                    defaultValue=""
                    className={`${field} ${light} cursor-pointer appearance-none pr-10 invalid:text-[#8d8d8d]`}
                    required
                  >
                    <option value="" disabled>
                      Select Category
                    </option>
                    <option value="men">Men</option>
                    <option value="women">Women</option>
                    <option value="kids">Kids</option>
                    <option value="accessories">Accessories</option>
                  </select>
                  <svg
                    className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2"
                    viewBox="0 0 24 24"
                    {...stroke}
                    strokeWidth={2}
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>

              <div>
                <label htmlFor="brand" className={label}>
                  Brand
                </label>
                <input
                  id="brand"
                  name="brand"
                  placeholder="Enter brand name"
                  className={`${field} ${light}`}
                />
              </div>
            </div>
          </section>

          {/* Pricing */}
          <section className={card}>
            <h2 className={cardTitle}>Pricing</h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-[1fr_1.22fr_1fr] sm:gap-5">
              <PriceField
                id="regularPrice"
                name="regularPrice"
                text="Regular Price"
              />
              <PriceField
                id="salesPrice"
                name="salesPrice"
                text="Sales Price"
              />
              <PriceField id="costPrice" name="costPrice" text="Cost Price" />
            </div>
          </section>

          {/* Inventory */}
          <section className={card}>
            <h2 className={cardTitle}>Inventory</h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2 sm:gap-5">
              <div>
                <label htmlFor="sku" className={label}>
                  SKU
                </label>
                <input
                  id="sku"
                  name="sku"
                  required
                  placeholder="Enter SKU"
                  className={`${field} ${light}`}
                />
              </div>
              <div>
                <label htmlFor="stock" className={label}>
                  Stock Quantity
                </label>
                <input
                  id="stock"
                  name="stock"
                  type="number"
                  min="0"
                  required
                  className={`${field} ${dark}`}
                />
              </div>
            </div>
          </section>

          {/* Variants */}
          <section className={card}>
            <h2 className={cardTitle}>Variants</h2>

            <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
              <div className="flex flex-wrap gap-x-20 gap-y-5">
                <div>
                  <p className={label}>Sizes</p>
                  <div className="mt-2.5 flex items-center gap-4">
                    {sizeOptions.map((size) => (
                      <label
                        key={size}
                        className="flex cursor-pointer items-center gap-1.5 text-xs"
                      >
                        <input
                          type="checkbox"
                          checked={sizes.includes(size)}
                          onChange={() => toggleSize(size)}
                          className="size-3.5 cursor-pointer accent-[#7B502E]"
                        />
                        {size}
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <p className={label}>Colours</p>
                  <div className="mt-2 flex items-center gap-3">
                    {colors.map((c) => (
                      <button
                        key={c.value}
                        type="button"
                        onClick={() => toggleColor(c.value)}
                        aria-label={`Colour ${c.value}`}
                        aria-pressed={c.selected}
                        style={{ backgroundColor: c.value }}
                        className={`size-4.5 cursor-pointer rounded-full border border-[#C8C8C8] transition-transform hover:scale-110 ${
                          c.selected
                            ? "ring-2 ring-[#7B502E] ring-offset-2"
                            : ""
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => colorInput.current?.click()}
                className="relative flex h-9.25 cursor-pointer items-center gap-4 rounded-lg bg-[#7B502E] px-6 text-xs font-medium text-white shadow-sm transition-opacity hover:opacity-90"
              >
                <svg
                  className="size-5"
                  viewBox="0 0 24 24"
                  {...stroke}
                  strokeWidth={1.8}
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
                Add More
                <input
                  ref={colorInput}
                  type="color"
                  onChange={addColor}
                  tabIndex={-1}
                  className="pointer-events-none absolute left-0 top-full size-0 opacity-0"
                />
              </button>
            </div>
          </section>

          {/* Images */}
          <section className={card}>
            <h2 className={cardTitle}>Images</h2>
            <p className={`${label} mt-3`}>Featured Image</p>

            <div className="flex flex-wrap gap-6">
              <div className="relative h-36 w-39.25 shrink-0">
                <button
                  type="button"
                  onClick={() => featuredInput.current?.click()}
                  aria-label={
                    featured ? "Change featured image" : "Upload featured image"
                  }
                  className="flex size-full cursor-pointer flex-col items-center justify-center overflow-hidden border border-[#C8C8C8] text-center transition-colors hover:bg-[#F9F6F1]"
                >
                  {featured ? (
                    <Image
                      src={featured.url}
                      alt="Featured"
                      height={20}
                      width={20}
                      className="size-full object-cover"
                    />
                  ) : (
                    <>
                      <svg
                        className="size-4.5"
                        viewBox="0 0 24 24"
                        {...stroke}
                        strokeWidth={1.5}
                      >
                        <path d="M12 16V4m-5 5 5-5 5 5M4 20h16" />
                      </svg>
                      <span className="mt-2.5 text-[11px] font-medium">
                        Click to upload
                      </span>
                      <span className="text-[10px] text-[#555]">
                        or drag and drop
                      </span>
                      <span className="mt-3 text-[9px] text-[#555]">
                        JPG,PNG (Max 5MB)
                      </span>
                    </>
                  )}
                </button>

                {featured && (
                  <button
                    type="button"
                    onClick={removeFeatured}
                    aria-label="Remove featured image"
                    className="absolute right-1.5 top-1.5 flex size-6 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-[#cb2222]"
                  >
                    <svg
                      className="size-3.5"
                      viewBox="0 0 24 24"
                      {...stroke}
                      strokeWidth={3}
                    >
                      <path d="M6 6l12 12M18 6 6 18" />
                    </svg>
                  </button>
                )}
              </div>
              <input
                ref={featuredInput}
                type="file"
                accept="image/png,image/jpeg"
                onChange={pickFeatured}
                className="hidden"
              />

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap gap-5">
                  {Array.from({ length: slots }, (_, i) => {
                    const img = gallery[i];
                    return (
                      <div
                        key={img?.id ?? `empty-${i}`}
                        className="group relative size-19.75 border border-[#D5D5D5]"
                      >
                        {img && (
                          <>
                            <Image
                              src={img.url}
                              alt=""
                              height={20}
                              width={20}
                              className="size-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => removeImage(img.id)}
                              aria-label="Remove image"
                              className="absolute right-0.5 top-0.5 flex size-5 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-opacity group-hover:opacity-100"
                            >
                              <svg
                                className="size-3"
                                viewBox="0 0 24 24"
                                {...stroke}
                                strokeWidth={3}
                              >
                                <path d="M6 6l12 12M18 6 6 18" />
                              </svg>
                            </button>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => galleryInput.current?.click()}
                  className="mt-4.5 flex h-8 cursor-pointer items-center gap-4 rounded-lg border border-[#D5D5D5] px-6 text-xs transition-colors hover:bg-[#F9F6F1]"
                >
                  <svg
                    className="size-4.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  Add more images
                </button>
                <input
                  ref={galleryInput}
                  type="file"
                  accept="image/png,image/jpeg"
                  multiple
                  onChange={pickGallery}
                  className="hidden"
                />
              </div>
            </div>
          </section>

          {/* Status */}
          <section className={card}>
            <h2 className={cardTitle}>Status</h2>
            <div className="mt-4 grid gap-5 sm:grid-cols-3">
              {statusOptions.map((opt) => (
                <label
                  key={opt.value}
                  className="flex cursor-pointer items-start gap-3"
                >
                  <input
                    type="radio"
                    name="status"
                    value={opt.value}
                    checked={status === opt.value}
                    onChange={() => setStatus(opt.value)}
                    className="peer sr-only"
                  />
                  <span className="mt-0.5 size-5 shrink-0 rounded-full bg-[#D9D9D9] transition-colors peer-checked:bg-[#7B502E] peer-focus-visible:ring-2 peer-focus-visible:ring-[#7B502E]/40" />
                  <span>
                    <span className="block text-xs font-medium leading-normal">
                      {opt.title}
                    </span>
                    <span className="block text-[11px] leading-normal text-[#555]">
                      {opt.desc}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </section>

          {/* Actions */}
          <div className="flex justify-end gap-4 pb-2">
            <Link
              href="/admin/products"
              className="flex h-10 items-center rounded-lg border border-[#454545] bg-white px-6 text-xs font-medium transition-colors hover:bg-[#F9F6F1]"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="h-10 cursor-pointer rounded-lg bg-[#7B502E] px-6 text-xs font-medium text-white transition-opacity hover:opacity-90"
            >
              Save Product
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
