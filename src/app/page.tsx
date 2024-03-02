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
      <section className="h-max grid grid-cols-2 bg-slate-200 bg-opacity-75">
        <section className="hero">
          <article className="pl-28">
            <h1 className="text-5xl mb-3">We are in together</h1>
            <h2 className="text-8xl font-semibold mb-6 mt-2">
              <span className="text-red-600">G</span>
              <span className="text-green-600">D</span>
              <span className="text-yellow-500">S</span>
              <span className="text-blue-600">C</span>
              <span className="text-red-600">-HUST</span>
            </h2>
            <p className="text-[1.35rem] me-32 pr-16 leading-10">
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
        <section className="features">
          <h1>
            Highlights of <span className="text-red-600">GDSC-HUST</span>
          </h1>
          <p>Google Development Student Club</p>
        </section>
        <Highlights />
        <Gallery />
        <article className="flex items-center mx-auto w-max mt-20 bg-slate-300/50 pl-[3.75rem] pr-20 rounded-3xl bg-no-repeat bg-contain shadow-md">
          <Image
            src={join_us}
            alt="Join Us"
            width={275}
            className="bg-[url('../assets/image/abt-element.png')] bg-contain bg-[right_0.75rem_top_3rem] bg-no-repeat"
            data-aos="zoom-in-left"
            data-aos-anchor-placement="bottom-bottom"
          />
          <div className="flex flex-col ml-8" data-aos="zoom-in-right">
            <h1 className="text-5xl mb-6 text-left leading-tight">
              Tham gia cùng <br /> chúng mình
            </h1>
            <Button className="text-3xl mt-1 p-8 px-10 w-max rounded-full bg-stone-50 text-neutral-700 hover:bg-blue-600 hover:text-stone-100 shadow-lg font-semibold">
              <FontAwesomeIcon icon={faArrowRight} className="mr-4" />
              JOIN US
            </Button>
          </div>
        </article>
      </main>
    </>
  );
}
