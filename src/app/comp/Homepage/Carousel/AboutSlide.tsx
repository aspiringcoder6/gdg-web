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
import Link from "next/link";

export default function PartnerSlide() {
  return (
    <>
      <AutoPlay />
      <section className="gap-x-20 md:max-xl:px-6">
        <Carousel
          opts={{
            loop: true,
            duration: 50,
            align: "start",
          }}
          className="mx-auto">
          <CarouselContent className="xl:grid xl:grid-cols-6">
            <CarouselItem className="flex items-center justify-center md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
              <Link href="https://www.hust.edu.vn/" target="_blank">
                <Image
                  src={logo_hust}
                  alt="HUST logo"
                  width={300}
                  className="md:relative md:max-lg:left-5 xl:left-14"
                />
              </Link>
            </CarouselItem>
            <CarouselItem className="flex items-center justify-center md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
              <Link href="https://svbk.hust.edu.vn/" target="_blank">
                <Image
                  src={logo_doan}
                  alt="Doan TN HUST logo"
                  width={100}
                  className="lg:relative xl:left-10"
                />
              </Link>
            </CarouselItem>
            <CarouselItem className="flex items-center justify-center md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
              <Link
                href="https://gdg.community.dev/gdg-ha-noi/"
                target="_blank">
                <Image src={logo_gdg} alt="GDG Hanoi logo" width={250} />
              </Link>
            </CarouselItem>
            <CarouselItem className="flex items-center justify-center md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
              <Link href="https://developers.google.com" target="_blank">
                <Image
                  src={logo_google_dev}
                  alt="Google For Developers logo"
                  width={275}
                  className="xl:relative xl:left-6"
                />
              </Link>
            </CarouselItem>
            <CarouselItem className="flex items-center justify-center xl:ml-[3.75rem] md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
              <Link href="https://nic.gov.vn/" target="_blank">
                <Image src={logo_nic} alt="NIC logo" width={150} />{" "}
              </Link>
            </CarouselItem>
            <CarouselItem className="flex items-center justify-center md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
              <Link href="https://xclass.edu.vn/" target="_blank">
                <Image src={logo_x_class} alt="X-Class logo" width={200} />
              </Link>
            </CarouselItem>
          </CarouselContent>
          <CarouselNext className="hidden" id="switch" />
        </Carousel>
      </section>
    </>
  );
}
