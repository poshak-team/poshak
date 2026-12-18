"use client";
import { Pagination, A11y, Autoplay } from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import ProductCard from "../products/_components/ProductCard";
import SwiperNavigation from "../products/_components/SwiperNavigation";
import { Heart } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";

const ProductDetailPage = () => {
  const imageUrls = [
    "/assets/images/tops.png",
    "/assets/images/productdetail2.jpg",
    "/assets/images/productdetail3.png",
  ];

  const [selected, setSelected] = useState(imageUrls[1]);
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("White");

  const sizes = ["XS", "S", "M", "L", "XL"];

  return (
    <>
      <div className="mx-auto mt-10 grid w-[95%] grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-12">
        {/* LEFT SIDE - PRODUCT IMAGES */}
        <div className="grid h-fit grid-cols-1 gap-3 sm:grid-cols-[100px_1fr] lg:col-span-7 ">
          {/* THUMBNAIL IMAGES */}
          <div className="order-2 grid grid-cols-2 gap-2 sm:order-1 sm:grid-cols-1 sm:grid-rows-2 sm:h-full">
            {imageUrls
              .filter((url) => url !== selected)
              .map((url, index) => (
                <button
                  key={url}
                  onClick={() => setSelected(url)}
                  className="relative h-full min-h-0 w-full overflow-hidden rounded-[10px]"
                >
                  <Image
                    src={url}
                    alt={`Product detail ${index + 1}`}
                    fill
                    sizes="(max-width: 640px) 50vw, 100px"
                    className="object-cover"
                  />
                </button>
              ))}
          </div>

          {/* MAIN IMAGE */}
          <div className="relative order-1 aspect-[4/5] w-full overflow-hidden rounded-[10px] sm:order-2 sm:aspect-auto sm:h-full sm:min-h-[600px]">
            <Image
              src={selected}
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              alt="Selected product"
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* RIGHT SIDE - PRODUCT INFORMATION */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          {/* PRODUCT TITLE */}
          <div>
            <h1 className="font-serif text-2xl font-semibold sm:text-3xl">
              Rib-knit off-shoulder top
            </h1>

            <p className="mt-2 text-lg">NPR 3,500</p>

            <div className="mt-3 flex items-center gap-2 text-sm">
              <span className="text-yellow-500">★★★★★</span>
              <span>4.8 (24 reviews)</span>
            </div>
          </div>

          {/* COLORS */}
          <div>
            <p className="mb-3 text-sm font-medium">
              Colors: <span className="font-normal">{selectedColor}</span>
            </p>

            <div className="flex gap-3">
              {[
                { name: "White", color: "#FFFFFF" },
                { name: "Pink", color: "#E879D8" },
                { name: "Black", color: "#000000" },
              ].map((item) => (
                <button
                  key={item.name}
                  onClick={() => setSelectedColor(item.name)}
                  className={`h-6 w-6 rounded-full border ${
                    selectedColor === item.name
                      ? "ring-2 ring-[#8B5B2A] ring-offset-2"
                      : "border-gray-300"
                  }`}
                  style={{ backgroundColor: item.color }}
                  aria-label={item.name}
                />
              ))}
            </div>
          </div>

          {/* SIZES */}
          <div>
            <p className="mb-3 text-sm font-medium">Size: {selectedSize}</p>

            <div className="flex flex-wrap gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-10 border px-3 py-1 text-sm ${
                    selectedSize === size
                      ? "border-black bg-black text-white"
                      : "border-gray-300 hover:border-black"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* QUANTITY */}
          <div>
            <p className="mb-3 text-sm font-medium">Quantity:</p>

            <div className="flex w-fit items-center border border-gray-300">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2"
              >
                -
              </button>

              <span className="min-w-10 text-center">{quantity}</span>

              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-2"
              >
                +
              </button>
            </div>
          </div>

          {/* ADD TO CART AND BUY NOW */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button className="rounded-lg border border-[#8B5B2A] py-3 text-sm font-medium transition hover:bg-[#8B5B2A] hover:text-white">
              Add To Cart
            </button>

            <button className="rounded-lg bg-black py-3 text-sm font-medium text-white transition hover:bg-gray-800">
              Buy Now
            </button>
          </div>

          {/* WISHLIST */}
          <button className="w-fit text-sm hover:text-[#8B5B2A] flex gap-1">
            <Heart size={20} /> Add to Wishlist
          </button>

          {/* PRODUCT DETAILS */}
          <div className="divide-y divide-gray-300 border-y border-gray-300">
            {["Product Details", "Size Guide", "Delivery and Returns"].map(
              (item) => (
                <details key={item} className="py-4">
                  <summary className="cursor-pointer text-sm font-medium">
                    {item}
                  </summary>

                  <p className="mt-3 text-sm text-gray-600">
                    Product information will appear here.
                  </p>
                </details>
              ),
            )}
          </div>
        </div>
      </div>
      <div className="my-10 mx-auto max-w-[90%] h-full relative">
        {/* Previous Button */}

        <Swiper
          // install Swiper modules
          modules={[Pagination, A11y, Autoplay]}
          spaceBetween={10}
          slidesPerView={4}
          pagination={{ clickable: true }}
          onSwiper={(swiper) => console.log(swiper)}
          onSlideChange={() => console.log("slide change")}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          loop={true}
          breakpoints={{
            320: {
              slidesPerView: 1,
              spaceBetween: 10,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 15,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1280: {
              slidesPerView: 4,
              spaceBetween: 20,
            },
          }}
        >
          <SwiperNavigation />
          <SwiperSlide>
            <ProductCard imageUrl="/assets/images/men1.png" />
          </SwiperSlide>
          <SwiperSlide>
            <ProductCard imageUrl="/assets/images/men2.png" />
          </SwiperSlide>
          <SwiperSlide>
            <ProductCard imageUrl="/assets/images/men3.jpg" />
          </SwiperSlide>
          <SwiperSlide>
            <ProductCard imageUrl="/assets/images/men4.png" />
          </SwiperSlide>
          <SwiperSlide>
            <ProductCard imageUrl="/assets/images/111.png" />
          </SwiperSlide>
          <SwiperSlide>
            <ProductCard imageUrl="/assets/images/112.png" />
          </SwiperSlide>
          <SwiperSlide>
            <ProductCard imageUrl="/assets/images/113.png" />
          </SwiperSlide>
          <SwiperSlide>
            <ProductCard imageUrl="/assets/images/114.png" />
          </SwiperSlide>
        </Swiper>
      </div>
    </>
  );
};

export default ProductDetailPage;
