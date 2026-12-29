import Link from "next/link";
import React from "react";

const Checkout = () => {
  //cartstore pending...
  return (
    <Link href={"/checkout"}>
      <button
        type="button"
        className="mt-8 flex h-11.25 w-full items-center justify-center rounded-lg bg-[#7b502e] px-6.25 py-3.5 text-[14px] font-bold text-white"
      >
        Proceed to Checkout
      </button>
    </Link>
  );
};

export default Checkout;
