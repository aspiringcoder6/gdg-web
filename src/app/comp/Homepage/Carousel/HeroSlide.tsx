import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
} from "@/components/ui/carousel";
import Image from "next/image";
import grp_1 from "@/assets/images/gallery/grp1.jpg";
import glr_2 from "@/assets/images/gallery/heroslide.jpg";
import grp_3 from "@/assets/images/gallery/grp3.jpg";
import { AutoPlay } from "@/data/Animation";

export default function ImageSlide() {
  return (
    <>
      <AutoPlay />
      <section className="flex items-center relative z-20 polygon">
        <Carousel
          opts={{
            loop: true,
            duration: 50,
            align: "center",
          }}
          className="polygon"
        >
          <CarouselContent>
            <CarouselItem>
              <Image src={grp_1} alt="GDG" />
            </CarouselItem>
            <CarouselItem>
              <Image src={glr_2} alt="GDG" />
            </CarouselItem>
            <CarouselItem>
              <Image src={grp_3} alt="GDG" />
            </CarouselItem>
          </CarouselContent>
          <CarouselNext className="hidden" id="switch" />
        </Carousel>
      </section>
    </>
  );
}
