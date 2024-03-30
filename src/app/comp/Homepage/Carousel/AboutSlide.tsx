import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
} from "@/components/ui/carousel";
import Image from "next/image";
import logo_hust from "@/assets/images/logos/hust_logo.png";
import logo_nic from "@/assets/images/logos/nic.png";
import logo_x_class from "@/assets/images/logos/x-class.png";
import logo_doan from "@/assets/images/logos/Logo Đoàn XXXVI-1.png";
import logo_gdg from "@/assets/images/logos/gdg-hanoi.png";
import logo_google_dev from "@/assets/images/logos/google-for-developers.svg";
import { AutoPlay } from "@/data/Animation";

export default function PartnerSlide() {
  return (
    <>
      <AutoPlay />
      <section className="gap-x-20">
        <Carousel
          opts={{
            loop: true,
            duration: 50,
            align: "start",
            breakpoints: {
              "(min-width: 976px)": {
                active: false,
              },
            },
          }}
          className="mx-auto">
          <CarouselContent className="lg:grid lg:grid-cols-6">
            <CarouselItem className="flex items-center justify-center">
              <Image
                src={logo_hust}
                alt="HUST logo"
                width={300}
                className="lg:relative lg:left-14"
              />
            </CarouselItem>
            <CarouselItem className="flex items-center justify-center">
              <Image
                src={logo_doan}
                alt="Doan TN HUST logo"
                width={100}
                className="lg:relative lg:left-10"
              />
            </CarouselItem>
            <CarouselItem className="flex items-center justify-center">
              <Image src={logo_gdg} alt="GDG Hanoi logo" width={250} />
            </CarouselItem>
            <CarouselItem className="flex items-center justify-center">
              <Image
                src={logo_google_dev}
                alt="Google For Developers logo"
                width={275}
              />
            </CarouselItem>
            <CarouselItem className="flex items-center justify-center">
              <Image src={logo_nic} alt="NIC logo" width={150} />
            </CarouselItem>
            <CarouselItem className="flex items-center justify-center">
              <Image src={logo_x_class} alt="X-Class logo" width={200} />
            </CarouselItem>
          </CarouselContent>
          <CarouselNext className="hidden" id="switch" />
        </Carousel>
      </section>
    </>
  );
}
