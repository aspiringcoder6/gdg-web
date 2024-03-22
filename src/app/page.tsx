import "./page.scss";
import ImageSlide from "./comp/Homepage/Carousel/HeroSlide";
import Gallery from "./comp/Homepage/Gallery/Gallery";
import Highlights from "./comp/Homepage/Highlight/Highlights";
import Image from "next/image";
import join_us from "@/assets/image/join_us.png";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import type { Metadata } from "next";
import Footer from "./comp/Footer/Footer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Trang chủ | GDSC-HUST",
  openGraph: {
    title: "Trang chủ | GDSC-HUST",
  },
};

export default function Page() {
  return (
    <>
      <section className="h-max flex flex-col-reverse lg:grid lg:grid-cols-2 bg-slate-100 bg-opacity-75">
        <section className="hero">
          <article className="max-lg:p-6 lg:pl-28" data-aos="fade-right">
            <h1 className="text-[1.5rem] md:text-3xl font-semibold text-stone-800 max-lg:mt-2 max-lg:leading-5 lg:text-5xl lg:mb-3">
              We are in together
            </h1>
            <h2 className="text-[3rem] md:text-6xl lg:text-8xl font-semibold mb-3 md:mb-4 lg:mb-6 md:mt-2">
              <span className="text-red-600">G</span>
              <span className="text-green-600">D</span>
              <span className="text-yellow-500">S</span>
              <span className="text-blue-600">C</span>
              <span className="text-red-600">-HUST</span>
            </h2>
            <p className="text-base md:text-xl leading-8 md:leading-9 lg:text-[1.3rem] lg:me-32 lg:pr-16 lg:leading-10">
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
      <div className="bg-[url('../assets/image/banner-6.png')] bg-no-repeat bg-cover">
        <main className="max-w-[1800px] mx-auto mb-20">
          <section className="features" data-aos="zoom-in-down">
            <h1>
              Highlights of <br className="md:hidden" />
              <span className="text-blue-600">GDSC-HUST</span>
            </h1>
            <p>Google Development Student Club</p>
          </section>
          <Highlights />
          <Gallery />
        </main>
      </div>
      <article className="callout">
        <div
          className="flex flex-col justify-center items-center w-full h-full"
          data-aos="fade-down">
          <h1
            className="max-lg:font-semibold text-stone-100 text-[2rem] phone-l:text-4xl font-semibold lg:text-6xl mb-4 lg:mb-10"
            id="callout">
            Tham gia cùng chúng mình
          </h1>
          <Button
            className="text-xl phone-l:text-2xl lg:text-3xl mt-1 p-6 phone-l:p-7 lg:p-8 lg:px-10 w-max bg-stone-50 hover:bg-blue-600 focus-visible:ring-0 hover:text-white text-blue-500 font-semibold rounded-full shadow-lg"
            asChild
            data-aos="zoom-in">
            <Link href="/contact">
              <FontAwesomeIcon icon={faArrowRight} className="mr-4" />
              JOIN US
            </Link>
          </Button>
        </div>
      </article>
      <Footer />
    </>
  );
}
