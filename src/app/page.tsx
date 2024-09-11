import "./page.scss";
import ImageSlide from "./comp/Homepage/Carousel/HeroSlide";
import Image from "next/image";
import recruit_banner from "@/assets/images/banners/recruit_gen4.png";
import Gallery from "./comp/Homepage/Gallery/Gallery";
import Highlights from "./comp/Homepage/Highlight/Highlights";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import type { Metadata } from "next";
import Footer from "./comp/Footer/Footer";
import Link from "next/link";
import { openGraph } from "@/data/metadata";
import dynamic from "next/dynamic";

export const metadata: Metadata = {
  title: "Trang chủ | GDSC-HUST",
  openGraph: openGraph("Trang chủ"),
};

const Popup = dynamic(() => import("./comp/Recruitments/Popup/Popup"));

export default function Page() {
  return (
    <>
      <section className="h-max flex flex-col-reverse lg:grid lg:grid-cols-2 bg-slate-100 bg-opacity-75">
        <section className="hero">
          <article
            className="max-lg:p-6 lg:pl-14 min-[1200px]:pl-20 xl:pl-28"
            data-aos="fade-right">
            <h1 className="text-[1.75rem] md:text-3xl font-semibold text-stone-800 max-lg:mt-2 max-lg:leading-5 lg:text-[2rem] xl:text-4xl 2xl:text-5xl md:mb-2">
              We are in together
            </h1>
            <h2 className="text-[3rem] phone-m:text-[3.5rem] md:text-6xl lg:text-[4rem] xl:text-[5rem] 2xl:text-8xl font-semibold md:mb-4 xl:mb-6">
              <span className="text-red-600">G</span>
              <span className="text-green-600">D</span>
              <span className="text-yellow-500">S</span>
              <span className="text-blue-600">C</span>
              <span className="text-red-600">-HUST</span>
            </h2>
            <p className="text-base md:text-xl lg:max-[1200px]:text-[1rem] min-[1200px]:max-xl:text-[1.2rem] xl:text-[1.3rem] 2xl:text-[1.5rem] xl:me-28 lg:pr-20 lg:leading-7 min-[1200px]:leading-8 xl:leading-9 2xl:leading-10 font-normal">
              Là một thành viên trong mạng lưới Google Developer Student Clubs
              (GDSC) toàn cầu, GDSC-HUST luôn cố gắng trở thành một cộng đồng
              chung lành mạnh{" "}
              {/*phát triển kỹ năng chuyên môn cũng như các kỹ năng mềm
              tới*/}{" "}
              cho toàn thể sinh viên đam mê công nghệ tại Đại học Bách Khoa Hà
              Nội.
            </p>
          </article>
        </section>
        <ImageSlide />
      </section>

      <section className="lg:bg-[url('../assets/images/banners/banner-6.png')] bg-no-repeat lg:max-xl:bg-contain lg:max-xl:bg-[center_top_4.5rem] xl:bg-cover">
        <section className="max-w-[1800px] mx-auto mb-20">
          <div className="features" data-aos="zoom-in-down">
            <h1>
              Highlights of <br className="md:hidden" />
              <span className="text-blue-600">GDSC-HUST</span>
            </h1>
            <p>Google Developer Student Club</p>
          </div>
          <Highlights />
          <Gallery />
        </section>
      </section>
      <Image
        src={recruit_banner}
        alt="Recruit Banner"
        className="w-full max-w-[1440px] mx-auto mb-2 md:mb-3 max-laptop:-mt-8 md:max-laptop:-mt-4 laptop:mb-4"
      />
      <article className="callout">
        <div
          className="flex flex-col justify-center items-center w-full h-full"
          data-aos="zoom-in-up">
          <h1
            className="max-lg:font-semibold max-md:text-center text-stone-100 text-[2rem] phone-l:text-4xl font-semibold lg:text-5xl xl:text-6xl mb-4 lg:mb-7 xl:mb-10"
            id="callout">
            Tham gia cùng <br className="md:hidden" /> chúng mình
          </h1>
          <Button
            className="text-xl phone-l:text-2xl lg:text-3xl mt-1 p-6 phone-l:p-7 lg:p-8 lg:px-10 w-max bg-stone-50 hover:bg-blue-600 focus-visible:ring-0 hover:text-white text-blue-500 font-semibold rounded-full shadow-lg"
            asChild
            data-aos="fade-down"
            data-aos-delay="200">
            <Link
              href="https://www.facebook.com/gdsc.hust/posts/pfbid026jRSsaGi7deYbfcNXrG89ME6gptoVozq2PMjKRFwV9nRjrTSTViWBMaJZMVnRTxHl?rdid=AkjTuQRvh97c4BDm"
              target="_blank">
              <FontAwesomeIcon icon={faArrowRight} className="mr-4" />
              JOIN US
            </Link>
          </Button>
        </div>
      </article>
      <Popup />
      <Footer />
    </>
  );
}
