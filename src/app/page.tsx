import "./page.scss";
import Animation from "@/data/Animation";
import ImageSlide from "./comp/Homepage/HeroSlide/HeroSlide";
import Gallery from "./comp/Homepage/Gallery/Gallery";
import Highlights from "./comp/Homepage/Highlight/Highlights";
import Image from "next/image";
import join_us from "@/assets/image/join_us.png";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trang chủ | GDSC-HUST",
  openGraph: {
    title: "Trang chủ | GDSC-HUST",
  },
};

export default function Page() {
  return (
    <>
      <Animation />
      <section className="h-max flex flex-col-reverse lg:grid lg:grid-cols-2 bg-slate-200 bg-opacity-75">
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
            <p className="text-base md:text-xl leading-8 md:leading-9 lg:text-[1.35rem] lg:me-32 lg:pr-16 lg:leading-10">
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
      <main className="max-w-[1800px] mx-auto mb-20">
        <section className="features" data-aos="zoom-in-down">
          <h1>
            Highlights of <br className="md:hidden" />
            <span className="text-red-600">GDSC-HUST</span>
          </h1>
          <p>Google Development Student Club</p>
        </section>
        <Highlights />
        <Gallery />
        <article className="flex max-md:flex-col items-center mx-6 phone-l:mx-10 md:mx-auto md:w-max mt-20 max-md:px-6 max-md:pb-8 md:pl-[3.75rem] md:pr-20 rounded-3xl bg-no-repeat bg-contain shadow-md glass">
          <Image
            src={join_us}
            alt="Join Us"
            width={275}
            className="bg-[url('../assets/image/abt-element.png')] bg-contain bg-[right_0.75rem_top_3rem] bg-no-repeat phone-s:max-lg:w-[240px] phone-l:max-md:w-[260px]"
            data-aos="zoom-in"
          />
          <div
            className="flex flex-col md:ml-6 lg:ml-8 mt-4"
            data-aos="zoom-in-right"
          >
            <h1
              className="max-lg:font-semibold text-stone-800 text-[2rem] phone-l:text-4xl lg:text-5xl mb-4 lg:mb-6 lg:text-left"
              id="callout"
            >
              Tham gia cùng <br /> chúng mình
            </h1>
            <Button className="text-xl phone-l:text-2xl lg:text-3xl mt-1 p-6 phone-l:p-7 lg:p-8 lg:px-10 w-max rounded-full bg-blue-600 text-stone-100 lg:bg-stone-50 lg:text-neutral-700 hover:bg-blue-600 hover:text-stone-100 shadow-lg font-semibold">
              <FontAwesomeIcon icon={faArrowRight} className="mr-4" />
              JOIN US
            </Button>
          </div>
        </article>
      </main>
    </>
  );
}
