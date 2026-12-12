import React from "react";
import CategoryBanner from "./_components/CategoryBanner";
import Container from "@/components/ui/Container";
import Image from "next/image";
import {
  ArrowRight,
  ArrowRightFromLine,
  ChevronRight,
  HeartIcon,
  Plus,
  ShoppingCart,
} from "lucide-react";
import ProductCard from "./_components/ProductCard";

const CategoryPage = () => {
  return (
    <section className="mx-auto w-full max-w-[100%] sm:max-w-[90%] px-4 sm:px-6 lg:px-0">
      {/* Category Banner */}
      <CategoryBanner />
      {/* Category Items */}
      <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 justify-items-center gap-x-2 gap-y-6">
        <div className="flex min-w-0 flex-col items-center gap-4">
          <Image
            src="/assets/images/111.png"
            alt="Men's Wear"
            height={100}
            width={100}
            className="h-[100px] w-[100px] max-w-full rounded-[10px] object-cover"
          />
          <p className="text-center font-inter text-[14px]">Men’s Wear</p>
        </div>

        <div className="flex min-w-0 flex-col items-center gap-4">
          <Image
            src="/assets/images/112.png"
            alt="Category background"
            height={100}
            width={100}
            className="h-[100px] w-[100px] max-w-full rounded-[10px] object-cover"
          />
          <p className="font-inter text-[14px]">Women’s Wear</p>
        </div>
        <div className="flex min-w-0 flex-col items-center gap-4">
          <Image
            src="/assets/images/113.png"
            alt="Category background"
            height={100}
            width={100}
            className="h-[100px] w-[100px] max-w-full rounded-[10px] object-cover"
          />
          <p className="font-inter text-[14px]">Kid’s Wear</p>
        </div>
        <div className="flex min-w-0 flex-col items-center gap-4">
          <Image
            src="/assets/images/114.png"
            alt="Category background"
            height={100}
            width={100}
            className="h-[100px] w-[100px] max-w-full rounded-[10px] object-cover"
          />
          <p className="font-inter text-[14px]">Caps</p>
        </div>
        <div className="flex min-w-0 flex-col items-center gap-4">
          <Image
            src="/assets/images/115.png"
            alt="Category background"
            height={100}
            width={100}
            className="h-[100px] w-[100px] max-w-full rounded-[10px] object-cover"
          />
          <p className="font-inter text-[14px]">Bags</p>
        </div>
      </div>
      {/* New Arrivals Section */}
      <div className="mt-6 flex flex-col gap-2">
        {/* Heading and View All */}
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-inter text-[18px] sm:text-[20px] font-medium leading-[140%]">
            New Arrivals
          </h2>

          <div className="flex shrink-0 items-center gap-1">
            <p className="font-inter text-[16px] sm:text-[18px] font-medium leading-[133%]">
              View All
            </p>
            <ArrowRight size={20} />
          </div>
        </div>

        {/* Second Line */}
        <p className="font-poppins text-[14px] font-normal leading-[100%] tracking-normal">
          Limited Time Offer
        </p>
      </div>
      {/* New Arrivals Card Section */}
      <div className="mt-4 flex flex-wrap sm:flex-nowrap  items-start justify-around gap-4">
        <div className="relative w-full max-w-[90%] sm:max-w-[45%] md:max-w-[23.5%] min-w-0 h-fit self-start border-[0.5px] border-[#AA876B] bg-[#F2EEE3] p-[1px] ">
          <button className="absolute min-h-[38px] min-w-[38px] top-4 right-6 z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/90 transition-colors duration-150 hover:text-pink-400">
            <HeartIcon size={24} strokeWidth={2} color="#000000" />
          </button>
          {/* Image */}
          <div className="relative aspect-[302/325] w-full max-w-full overflow-hidden">
            <Image
              src="/assets/images/201.jpg"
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
        <div className="relative w-full max-w-[90%] sm:max-w-[45%] md:max-w-[23.5%] min-w-0 h-fit self-start border-[0.5px] border-[#AA876B] bg-[#F2EEE3] p-[1px] ">
          <button className="absolute min-h-[38px] min-w-[38px] top-4 right-6 z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/90 transition-colors duration-150 hover:text-pink-400">
            <HeartIcon size={24} strokeWidth={2} color="#000000" />
          </button>
          {/* Image */}
          <div className="relative aspect-[302/325] w-full max-w-full overflow-hidden">
            <Image
              src="/assets/images/111.png"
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
        <div className="relative w-full max-w-[90%] sm:max-w-[45%] md:max-w-[23.5%] min-w-0 h-fit self-start border-[0.5px] border-[#AA876B] bg-[#F2EEE3] p-[1px] ">
          <button className="absolute min-h-[38px] min-w-[38px] top-4 right-6 z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/90 transition-colors duration-150 hover:text-pink-400">
            <HeartIcon size={24} strokeWidth={2} color="#000000" />
          </button>
          {/* Image */}
          <div className="relative aspect-[302/325] w-full max-w-full overflow-hidden">
            <Image
              src="/assets/images/202.jpg"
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
        <div className="relative w-full max-w-[90%] sm:max-w-[45%] md:max-w-[23.5%] min-w-0 h-fit self-start border-[0.5px] border-[#AA876B] bg-[#F2EEE3] p-[1px] ">
          <button className="absolute min-h-[38px] min-w-[38px] top-4 right-6 z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/90 transition-colors duration-150 hover:text-pink-400">
            <HeartIcon size={24} strokeWidth={2} color="#000000" />
          </button>
          <button className="absolute min-h-[42px] min-w-[42px] top-[40%] right-6 z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/90 transition-colors duration-150 hover:text-pink-400">
            <ChevronRight size={24} strokeWidth={2} color="#000000" />
          </button>
          {/* Image */}
          <div className="relative aspect-[302/325] w-full max-w-full overflow-hidden">
            <Image
              src="/assets/images/203.jpg"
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
      </div>
      <button className=" mx-auto flex w-fit items-center justify-center gap-[10px] rounded-[10px] border border-[#9F9F9F] bg-[#7B502E] px-5 py-[10px] font-poppins text-[16px] leading-[100%] tracking-normal text-white my-4">
        View All Flash Deals
      </button>
      <div className=" mt-1 flex h-[260px] sm:h-[320px] md:h-[362px] w-full items-center justify-center overflow-hidden rounded-[10px] bg-[#E5D9CB]">
        <div className="basis-3/3 sm:basis-1/3">
          <div className="flex w-full flex-col items-start px-8 min-h-50 justify-center gap-3">
            <p className="font-inter text-[20px] font-medium leading-[100%] sm:text-[30px]">
              Limited Time Offer
            </p>

            <h1 className="font-playfair text-[30px] font-normal leading-[120%] sm:text-[40px]">
              SUMMER SALE
            </h1>

            <p className="font-poppins text-[16px] font-normal leading-[100%] sm:text-[20px]">
              Up to 50% OFF
            </p>
            <button className="flex w-fit items-center justify-center gap-[10px] bg-[#7B502E] px-5 py-[10px] font-poppins text-[16px] leading-[100%] tracking-normal text-white my-4">
              SHOP SALE
            </button>
          </div>
        </div>
        <div className="mx-auto h-full w-full basis-full p-4 sm:basis-2/3">
          <div className="relative h-full w-full">
            <Image
              src="/assets/images/flashbanner.jpg"
              alt="Summer Sale"
              fill
              sizes="(max-width: 640px) 100vw, 66vw"
              className="object-cover object-[center_20%]"
            />
          </div>
        </div>
      </div>

      {/* Men's Collection */}

      <div className="flex w-full items-center justify-between mt-4">
        <h2 className="font-playfair text-left text-[20px] font-medium leading-[133%] sm:text-[24px]">
          Men's Collection Drop
        </h2>
      </div>
      <div className="mt-4 flex flex-wrap sm:flex-nowrap  items-start justify-around gap-4">
        <ProductCard imageUrl="/assets/images/men1.png" />
        <ProductCard imageUrl="/assets/images/men2.png" />
        <ProductCard imageUrl="/assets/images/men3.jpg" />
        <ProductCard imageUrl="/assets/images/men4.png" />
      </div>
      <button className=" mx-auto flex w-fit items-center justify-center gap-[10px] rounded-[10px] border border-[#9F9F9F] bg-[#7B502E] px-5 py-[10px] font-poppins text-[16px] leading-[100%] tracking-normal text-white my-4">
        View All Men's Wear
      </button>

      {/* Women's Collection */}

      <div className="flex w-full items-center justify-between mt-4">
        <h2 className="font-playfair text-left text-[20px] font-medium leading-[133%] sm:text-[24px]">
          Women's Collection Drop
        </h2>
      </div>
      <div className="mt-4 flex flex-wrap sm:flex-nowrap items-start justify-around gap-4">
        <ProductCard imageUrl="/assets/images/women1.jpg" />
        <ProductCard imageUrl="/assets/images/women2.png" />
        <ProductCard imageUrl="/assets/images/women3.jpg" />
        <ProductCard imageUrl="/assets/images/women4.png" />
      </div>
      <button className=" mx-auto flex w-fit items-center justify-center gap-[10px] rounded-[10px] border border-[#9F9F9F] bg-[#7B502E] px-5 py-[10px] font-poppins text-[16px] leading-[100%] tracking-normal text-white my-4">
        View All Women's Wear
      </button>

      {/* Kid's Collection */}

      <div className="flex w-full items-center justify-between mt-4">
        <h2 className="font-playfair text-left text-[20px] font-medium leading-[133%] sm:text-[24px]">
          Kid's Collection Drop
        </h2>
      </div>
      <div className="mt-4 flex flex-wrap sm:flex-nowrap items-start justify-around gap-4">
        <ProductCard imageUrl="/assets/images/kid1.jpg" />
        <ProductCard imageUrl="/assets/images/kid2.jpg" />
        <ProductCard imageUrl="/assets/images/kid3.jpg" />
        <ProductCard imageUrl="/assets/images/kid4.png" />
      </div>
      <button className=" mx-auto flex w-fit items-center justify-center gap-[10px] rounded-[10px] border border-[#9F9F9F] bg-[#7B502E] px-5 py-[10px] font-poppins text-[16px] leading-[100%] tracking-normal text-white my-4">
        View All Kid's Wear
      </button>

      {/* Bag and Cap */}
      <div className="w-fit flex gap-2 mx-auto sm:mx-0">
        <button className=" mx-auto flex w-fit items-center justify-center gap-[10px] rounded-[10px] border border-[#9F9F9F] bg-[#7B502E] px-5 py-[10px] font-poppins text-[16px] leading-[100%] tracking-normal text-white my-4 hover:bg-white hover:text-[#7B502E] transition-colors duration-200">
          CAPS
        </button>
        <button className=" mx-auto flex w-fit items-center justify-center gap-[10px] rounded-[10px] border border-[#9F9F9F] bg-[#7B502E] px-5 py-[10px] font-poppins text-[16px] leading-[100%] tracking-normal text-white my-4 hover:bg-white hover:text-[#7B502E] transition-colors duration-200">
          BAGS
        </button>
      </div>
      <div className="mt-4 flex flex-wrap sm:flex-nowrap items-start justify-around gap-4">
        <ProductCard imageUrl="/assets/images/cap1.png" />
        <ProductCard imageUrl="/assets/images/bag1.png" />
        <ProductCard imageUrl="/assets/images/cap2.png" />
        <ProductCard imageUrl="/assets/images/bag2.png" />
      </div>

      {/* Flagship Stores */}
      <div className="flex w-full items-center justify-between mt-4">
        <h2 className="font-playfair text-left text-[20px] font-medium leading-[133%] sm:text-[24px]">
          FLAGSHIP STORES
        </h2>
      </div>

      <div className="mt-4 flex flex-wrap sm:flex-nowrap items-start justify-around gap-4 sm:gap-1">
        <div className="relative w-full max-w-[90%] sm:max-w-[30%] md:max-w-[33%] min-w-0 h-fit self-start border-[0.5px] border-[#AA876B] bg-[#E5D9CB] p-[1px] rounded-[10px] ">
          {/* Image */}
          <div className="relative aspect-[302/325] w-full max-w-full overflow-hidden">
            <Image
              src={"/assets/images/store1.jpg"}
              alt="Product"
              fill
              sizes="(max-width: 640px) 90vw, (max-width: 768px) 45vw, 23.5vw"
              className="object-cover rounded-[16px] p-2"
            />
          </div>
          <div className="w-[100%] mx-auto min-h-[64px] flex justify-between items-center p-2">
            <div className="flex justify-center items-center rounded-[5px]">
              <p className="font-poppins text-[12px] sm:text-[10px] md:text-[14px] lg:text-[14px] font-bold leading-[100%] tracking-normal">
                KATHMANDU
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="font-poppins text-[12px] sm:text-[10px] md:text-[14px] lg:text-[14px] font-normal leading-[100%] tracking-normal">
                Kirtipur
              </p>
              <p className="font-poppins text-[12px] sm:text-[10px] md:text-[14px] lg:text-[14px] font-normal leading-[100%] tracking-normal">
                9807265623
              </p>
            </div>
          </div>
        </div>
        <div className="relative w-full max-w-[90%] sm:max-w-[30%] md:max-w-[33%] min-w-0 h-fit self-start border-[0.5px] border-[#AA876B] bg-[#E5D9CB] p-[1px] rounded-[10px] ">
          {/* Image */}
          <div className="relative aspect-[302/325] w-full max-w-full overflow-hidden">
            <Image
              src={"/assets/images/store2.jpg"}
              alt="Product"
              fill
              sizes="(max-width: 640px) 90vw, (max-width: 768px) 45vw, 23.5vw"
              className="object-cover rounded-[16px] p-2"
            />
          </div>
          <div className="w-[100%] mx-auto min-h-[64px] flex justify-between items-center p-2">
            <div className="flex justify-center items-center rounded-[5px]">
              <p className="font-poppins text-[14px] font-bold leading-[100%] tracking-normal">
                POKHARA
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="font-poppins text-[14px] font-normal leading-[100%] tracking-normal">
                New Road, Pokhara
              </p>
              <p className="font-poppins text-[14px] font-normal leading-[100%] tracking-normal">
                9807265623
              </p>
            </div>
          </div>
        </div>
        <div className="relative w-full max-w-[90%] sm:max-w-[30%] md:max-w-[33%] min-w-0 h-fit self-start border-[0.5px] border-[#AA876B] bg-[#E5D9CB] p-[1px] rounded-[10px] ">
          {/* Image */}
          <div className="relative aspect-[302/325] w-full max-w-full overflow-hidden">
            <Image
              src={"/assets/images/store3.jpg"}
              alt="Product"
              fill
              sizes="(max-width: 640px) 90vw, (max-width: 768px) 45vw, 23.5vw"
              className="object-cover rounded-[16px] p-2"
            />
          </div>
          <div className="w-[100%] mx-auto min-h-[64px] flex justify-between items-center p-2">
            <div className="flex justify-center items-center rounded-[5px]">
              <p className="font-poppins text-[14px] font-bold leading-[100%] tracking-normal">
                CHITWAN
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="font-poppins text-[14px] font-normal leading-[100%] tracking-normal">
                Bharatpur
              </p>
              <p className="font-poppins text-[14px] font-normal leading-[100%] tracking-normal">
                9807265623
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="h-100 w-[100%] bg-red-200 mt-8"></div>
    </section>
  );
};

export default CategoryPage;
