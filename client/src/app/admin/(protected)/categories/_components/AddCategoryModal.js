"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { createPortal } from "react-dom";

export default function AddCategoryModal({ onClose, onAdd }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState(null); // { file, url }
  const [active, setActive] = useState(true);
  const fileInput = useRef(null);

  function pickImage(img) {
    const file = img.target.files?.[0];
    if (file) {
      if (image) URL.revokeObjectURL(image.url); // free the old preview
      setImage({ file, url: URL.createObjectURL(file) });
    }
    img.target.value = "";
  }

  function removeImage() {
    if (image) URL.revokeObjectURL(image.url); // free the preview
    setImage(null);
  }

  function close() {
    if (image) URL.revokeObjectURL(image.url);
    onClose();
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;

    // TODO: send { name, image file, status } to your API
    onAdd({
      name: trimmed,
      img: image?.url ?? "/assets/images/placeholder.png",
      count: 0,
      active,
    });
  }

  return createPortal(
    <div
      onClick={close}
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/30 p-4"
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-category-title"
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        className="max-h-[calc(100dvh-2rem)] w-full max-w-130 overflow-y-auto rounded-xl bg-[#FFFF] font-['Inter'] text-black shadow-xl"
      >
        {/* Header */}
        <div className="flex h-18 items-center justify-between border-b border-[#E5D9CA] px-6">
          <div className="flex items-center gap-5">
            <Image
              src={"/icons/admin/category.svg"}
              alt=""
              height={20}
              width={20}
              className="size-8"
            />
            <h2
              id="add-category-title"
              className="text-lg font-['Inter'] text-[18px] font-medium"
            >
              Add New Category
            </h2>
          </div>

          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="cursor-pointer rounded-md p-1 transition-transform hover:scale-110"
          >
            <Image
              src={"/icons/admin/cross (1).svg"}
              alt=""
              height={20}
              width={20}
              className="size-6 shrink-0"
            />
          </button>
        </div>

        <div className="px-6 pt-3 sm:px-9">
          {/* Name */}
          <label
            htmlFor="categoryName"
            className="mb-2 block text-black font-['Inter'] text-[14px] not-italic font-normal"
          >
            Category Name *
          </label>
          <div className="flex h-11.5 items-center gap-3 rounded-lg border border-[#BEBDBD] px-3.5 focus-within:border-[#7B502E] focus-within:ring-2 focus-within:ring-[#7B502E]/25">
            <Image
              src={"/icons/admin/Products.svg"}
              alt=""
              height={20}
              width={20}
              className="size-5 shrink-0"
            />
            <input
              id="categoryName"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="T-Shirts"
              maxLength={40}
              required
              autoFocus
              className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-[#8d8d8d]"
            />
          </div>

          {/* Image */}
          <p className="mb-2 mt-5 text-[#24201D] font-['Inter'] text-[14px] not-italic font-medium">
            Category image
          </p>
          <div className="flex items-center gap-4 rounded-lg border border-[#EADFD0] p-3">
            {image ? (
              <div className="relative shrink-0">
                <Image
                  src={image.url}
                  alt=""
                  height={20}
                  width={20}
                  className="h-20 w-20.5 rounded-lg object-cover"
                />
                <button
                  type="button"
                  onClick={removeImage}
                  aria-label="Remove image"
                  className="absolute -right-2 -top-2 flex size-5 cursor-pointer items-center justify-center rounded-full bg-black/20  shadow transition-transform hover:scale-110"
                >
                  <Image
                    src={"/icons/admin/cross.svg"}
                    alt=""
                    height={20}
                    width={20}
                    className="size-3 shrink-0"
                  />
                </button>
              </div>
            ) : (
              <div className="flex h-20 w-20.5 shrink-0 items-center justify-center rounded-lg border border-dashed border-[#C8C8C8] text-[#8d8d8d]">
                <svg
                  className="size-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 16V4m-5 5 5-5 5 5M4 20h16" />
                </svg>
              </div>
            )}

            <p className="min-w-0 flex-1 truncate text-[14px] font-['Inter'] text-[#61564E]">
              {image
                ? `${name.trim() || "Category"} preview`
                : "No image selected"}
            </p>

            <button
              type="button"
              onClick={() => fileInput.current?.click()}
              className="h-11.5 shrink-0 cursor-pointer font-['Inter'] rounded-md border border-[#EADFD0] bg-white px-4 text-[14px] font-medium transition-colors hover:bg-[#F9F6F1]"
            >
              {image ? "Replace image" : "Upload image"}
            </button>
            <input
              ref={fileInput}
              type="file"
              accept="image/png,image/jpeg"
              onChange={pickImage}
              className="hidden"
            />
          </div>

          {/* Status */}
          <p className="mb-2.5 mt-7 text-[16px] font-['Inter'] font-normal text-black">
            Status
          </p>
          <div className="flex items-center gap-8">
            <label className="flex cursor-pointer items-center gap-2.5 text-xs">
              <input
                type="radio"
                name="status"
                checked={active}
                onChange={() => setActive(true)}
                className="size-4.5 cursor-pointer accent-black"
              />
              <span className={active ? "text-[#7B502E]" : ""}>Active</span>
            </label>
            <label className="flex cursor-pointer items-center gap-2.5 text-xs">
              <input
                type="radio"
                name="status"
                checked={!active}
                onChange={() => setActive(false)}
                className="size-4.5 cursor-pointer accent-black"
              />
              <span className={!active ? "text-[#7B502E]" : ""}>Inactive</span>
            </label>
          </div>

          <div className="mt-5 border-t border-[#EADFD0]" />
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-5 px-6 pb-3 pt-6">
          <button
            type="button"
            onClick={close}
            className="h-11.5 w-31.5 cursor-pointer rounded-lg border border-[#EADFD0] bg-white text-xs transition-colors hover:bg-[#F9F6F1]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="h-11.5 w-31.75 cursor-pointer rounded-lg bg-[#7B502E] text-xs font-medium text-white transition-opacity hover:opacity-90"
          >
            Add Category
          </button>
        </div>
      </form>
    </div>,
    document.body,
  );
}
