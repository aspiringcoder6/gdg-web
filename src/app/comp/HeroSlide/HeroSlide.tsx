"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
} from "@/components/ui/carousel";
import Image from "next/image";
import grp_1 from "@/assets/image/grp1.jpg";
import grp_2 from "@/assets/image/grp2.jpg";
import grp_3 from "@/assets/image/grp3.jpg";
import { useEffect } from "react";

export default function ImageSlide() {
  useEffect(() => {
    const switch_btn = document.getElementById("switch");
    const switch_interval = setInterval(() => {
      switch_btn?.click();
    }, 3000);

    return () => {
      clearInterval(switch_interval);
    };
  }, []);

  return (
    <section className="flex items-center relative z-20 polygon">
      <Carousel
        opts={{
          loop: true,
          duration: 50,
          align: "center",
        }}
        className="polygon">
        <CarouselContent>
          <CarouselItem>
            <Image src={grp_1} alt="GDSC" />
          </CarouselItem>
          <CarouselItem>
            <Image src={grp_2} alt="GDSC" />
          </CarouselItem>
          <CarouselItem>
            <Image src={grp_3} alt="GDSC" />
          </CarouselItem>
        </CarouselContent>
        <CarouselNext className="hidden" id="switch" />
      </Carousel>
    </section>
  );
}
