import { ChevronLeft, ChevronRight } from "lucide-react";
import { useSwiper } from "swiper/react";

const SwiperNavigation = () => {
  const swiper = useSwiper();
  return (
    <>
      <button
        className="absolute min-h-[42px] min-w-[42px] top-[40%] left-6 z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/90 transition-colors duration-150 hover:text-pink-400"
        onClick={() => swiper.slidePrev()}
      >
        <ChevronLeft size={24} strokeWidth={2} color="#000000" />
      </button>

      <button
        className="absolute min-h-[42px] min-w-[42px] top-[40%] right-6 z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/90 transition-colors duration-150 hover:text-pink-400"
        onClick={() => swiper.slideNext()}
      >
        <ChevronRight size={24} strokeWidth={2} color="#000000" />
      </button>
    </>
  );
};

export default SwiperNavigation;
