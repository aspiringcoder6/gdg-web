"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export const Animation = () => {
  useEffect(() => {
    AOS.init();
  }, []);

  return null;
};

export const AutoPlay = () => {
  useEffect(() => {
    const switch_btn = document.getElementById("switch");
    const switch_interval = setInterval(() => {
      switch_btn?.click();
    }, 3000);

    return () => {
      clearInterval(switch_interval);
    };
  }, []);

  return null;
};
