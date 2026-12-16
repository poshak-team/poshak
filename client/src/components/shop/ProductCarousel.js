"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, A11y } from "swiper/modules";
import "swiper/css";

import Button from "@/components/ui/Button";
import ProductCard from "@/components/shop/ProductCard";

function ProductCarousel({
  products = [],
  onAddToCart,
  onToggleWishlist,
  ctaLabel = "",
  ctaHref = "",
  cardClassName = "border-[#e6dec8] bg-[#f8f3e6]",
  prevAriaLabel = "Previous products",
  nextAriaLabel = "Next products",
}) {
  const [swiperInstance, setSwiperInstance] = useState(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  useEffect(() => {
    if (!swiperInstance || !prevRef.current || !nextRef.current) return;

    swiperInstance.params.navigation.prevEl = prevRef.current;
    swiperInstance.params.navigation.nextEl = nextRef.current;
    swiperInstance.navigation.destroy();
    swiperInstance.navigation.init();
    swiperInstance.navigation.update();
  }, [swiperInstance]);

  if (!products.length) return null;

  return (
    <div>
      <div className="relative">
        <button
          ref={prevRef}
          type="button"
          aria-label={prevAriaLabel}
          className="absolute top-1/2 left-3.5 z-20 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#e5dfd5] bg-white text-[#2b2118] shadow-sm transition-colors hover:border-[#8B5B2A] disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <Swiper
          modules={[Navigation, A11y]}
          spaceBetween={16}
          slidesPerView={1.2}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 16 },
            1024: { slidesPerView: 4, spaceBetween: 16 },
          }}
          onSwiper={setSwiperInstance}
        >
          {products.map((product) => (
            <SwiperSlide
              key={product.id ?? product._id ?? product.name}
              className="!h-auto"
            >
              <ProductCard
                product={product}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                className={`h-full ${cardClassName}`}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          ref={nextRef}
          type="button"
          aria-label={nextAriaLabel}
          className="absolute top-1/2 right-3.5 z-20 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#e5dfd5] bg-white text-[#2b2118] shadow-sm transition-colors hover:border-[#8B5B2A] disabled:opacity-40"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {ctaLabel && ctaHref && (
        <div className="mt-6 flex justify-center">
          <Link href={ctaHref}>
            <Button
              type="button"
              variant="brand"
              size="md"
              className="rounded-[6px] border-none bg-accent-warm px-5 py-2 text-xs font-medium hover:bg-accent"
            >
              {ctaLabel}
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
export default ProductCarousel;
