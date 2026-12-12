import { ChevronRight, HeartIcon, Plus, ShoppingCart } from "lucide-react";
import Image from "next/image";
import React from "react";

const ProductCard = ({ imageUrl }) => {
  return (
    <div className="relative w-full max-w-[90%] sm:max-w-[45%] md:max-w-[23.5%] min-w-0 h-fit self-start border-[0.5px] border-[#AA876B] bg-[#F2EEE3] p-[1px] ">
      <button className="absolute min-h-[38px] min-w-[38px] top-4 right-6 z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/90 transition-colors duration-150 hover:text-pink-400">
        <HeartIcon size={24} strokeWidth={2} color="#000000" />
      </button>

      {/* Image */}
      <div className="relative aspect-[302/325] w-full max-w-full overflow-hidden">
        <Image
          src={imageUrl}
          alt="Product"
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 768px) 45vw, 23.5vw"
          className="object-cover"
        />
      </div>
      <div className="w-[100%] mx-auto min-h-[64px] flex justify-between items-center p-2">
        <div className="flex flex-col gap-2">
          <p className="font-poppins text-[14px] font-medium leading-[100%] tracking-normal">
            Rib-knit off-shoulder top
          </p>
          <p className="font-poppins text-[14px] font-normal leading-[100%] tracking-normal">
            NPR 2,000
          </p>
        </div>
        <div className="h-[38px] w-[38px] rounded-[5px] border border-black bg-white flex justify-center items-center rounded-[5px] border-[1.5px] border-[#000000] p-[3px]">
          <Plus color="#000000" strokeWidth={1.5} />
        </div>
      </div>
      <button className="w-[90%] mx-auto min-h-[48px] flex flex-wrap justify-center items-center gap-1 my-2 border border-[#9F9F9F] rounded-[10px]">
        <ShoppingCart color="#000000" />
        <p className="font-poppins text-[14px] font-medium leading-[100%] tracking-normal">
          Add To Cart
        </p>
      </button>
    </div>
  );
};

export default ProductCard;
