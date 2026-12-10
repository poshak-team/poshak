"use client";
import { useRouter } from "next/navigation";
import React from "react";

const BackButton = () => {
  const router = useRouter();

  function goback() {
    router.back();
  }
  return (
    <button
      type="button"
      onClick={goback}
      aria-label="Close"
      className="cursor-pointer"
    >
      <svg
        className="h-5 w-5"
        viewBox="0 0 20 20"
        fill="none"
        stroke="#000"
        strokeWidth="1.5"
        strokeLinecap="round"
      >
        <path d="M4 4l12 12M16 4 4 16" />
      </svg>
    </button>
  );
};

export default BackButton;
