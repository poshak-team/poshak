import Image from "next/image";
import React from "react";

const CategoryBanner = () => {
  return (
    <div className="relative mt-1 flex h-[260px] sm:h-[320px] md:h-[362px] w-full items-center justify-center overflow-hidden rounded-[10px] bg-background-tertiary">
      {/* Background Image */}
      <div className="absolute bottom-0 right-0 h-[200px] w-full sm:top-[60px] sm:h-[260px] sm:w-[380px] md:h-[312px] md:w-[477px]">
        <Image
          src="/assets/images/category-background.png"
          alt="Category background"
          fill
          priority
          sizes="(max-width: 640px) 100vw, 477px"
          className="object-cover"
        />
      </div>

      {/* Banner Content */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-6 sm:gap-8 px-3">
        <h5 className="font-inter text-center text-[14px] sm:text-[18px] md:text-[20px] font-medium leading-[140%]">
          NEW SEASON, NEW YOU
        </h5>

        <h1 className="font-playfair text-center text-[clamp(28px,7vw,60px)] font-normal leading-[120%]">
          POSHAK COLLEC<span className="text-white">TION</span>
        </h1>
      </div>
    </div>
  );
};

export default CategoryBanner;
