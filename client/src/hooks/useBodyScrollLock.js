"use client";

import { useEffect } from "react";

const useBodyScrollLock = (locked) => {
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;

    if (locked) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [locked]);
};

export default useBodyScrollLock;
