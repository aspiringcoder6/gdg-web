import type { Metadata } from "next";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import "./page.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import Footer from "@/app/comp/Footer/Footer";
import PartnerSlide from "../comp/Homepage/Carousel/AboutSlide";
import Image from "next/image";
import g1 from "@/assets/images/gallery/banner_2.jpg";
import { openGraph } from "@/data/metadata";

export const metadata: Metadata = {
  title: "Về chúng tôi | GDG-HUST",
  openGraph: openGraph("Về chúng tôi"),
};

export default function Page() {
  return (
    <>
      <main>
        <section className="banner">
          <div
            className="w-2/3 xl:w-3/4 max-lg:px-8 pl-10 md:max-xl:pl-16 pb-10 md:pb-12 xl:pb-[3.5rem] relative laptop:left-20 xl:left-0 text-stone-50"
            data-aos={/* "fade-left" */ ""}
          >
            <h1>Về chúng tôi</h1>
            <section className="banner-link">
              <Link href="/" className="mr-2 hover:text-blue-400">
                Trang chủ
              </Link>
              <FontAwesomeIcon
                icon={faAngleRight}
                className="xl:mx-2"
                size="xs"
              />
              <span className="ml-2">Về chúng tôi</span>
            </section>
          </div>
        </section>

        <section className="flex justify-center items-center h-max xl:h-max xl:py-8 bg-slate-50 lg:bg-[url('../assets/images/banners/banner-4.png')] bg-no-repeat bg-cover lg:max-xl:bg-[center_top_-3rem] xl:bg-[center_top_-16rem] min-[1600px]:bg-[center_top_-20rem] 2xl:bg-[center_top_-20rem]">
          <div className="flex flex-col lg:text-center p-5 pb-8 lg:p-16">
            <h1
              className="text-[2rem] md:text-4xl lg:text-[3.5rem] xl:text-8xl font-semibold mb-2 md:mb-4 lg:mb-8 xl:mb-10 text-neutral-600"
              data-aos={/* "zoom-in-down" */ ""}
            >
              Giới thiệu
            </h1>
            <div
              className="max-lg:leading-6 md:text-lg lg:text-xl xl:text-2xl text-gray-600 font-normal lg:max-[1200px]:px-20 min-[1200px]:max-xl:px-32 xl:px-40 min-[1600px]:px-52 2xl:px-80"
              data-aos={/* "zoom-in" */ ""}
            >
              <p className="mb-4 xl:mb-10">
                <span className="font-semibold text-red-600">Google </span>
                <span className="font-semibold text-green-600">Developer </span>
                <span className="font-semibold text-yellow-500">Groups </span>
                <span className="font-semibold text-blue-600">on Campus </span>
                là một cộng đồng năng động và đa dạng, được tạo ra để kết nối và
                truyền cảm hứng cho những sinh viên tại các trường Đại học trên
                toàn quốc, những người sở hữu niềm đam mê sâu sắc đối với công
                nghệ và ham muốn khám phá những xu hướng và đổi mới công nghệ
                toàn cầu.
              </p>
              <p>
                Được sự ủng hộ và đồng hành của Google, mục tiêu chính của chúng
                tôi là xây dựng các câu lạc bộ tại các trường Đại học, tập trung
                vào việc tìm ra các giải pháp sáng tạo và hiệu quả cho những
                thách thức và vấn đề mà cộng đồng đang phải đối mặt.
              </p>
            </div>
          </div>
        </section>

        <div className="h-1.5 w-full flex lg:hidden">
          <div className="bg-red-600 w-1/4"></div>
          <div className="bg-green-600 w-1/4"></div>
          <div className="bg-yellow-500 w-1/4"></div>
          <div className="bg-blue-600 w-1/4"></div>
        </div>

        <section className="grid md:grid-cols-[320px_auto] lg:grid-cols-[420px_auto] min-[1200px]:grid-cols-2 h-max lg:text-7xl">
          <article className="max-md:hidden">
            <section className="grid min-[1200px]:grid-cols-2 h-3/5">
              <div className="bg-[url('../assets/images/gallery/duy2.jpg')] bg-cover bg-center shadow-sm border-r-stone-300 border-r-2"></div>
              <div className="bg-[url('../assets/images/gallery/minh.jpg')] bg-cover bg-center shadow-sm border-r-stone-300 "></div>
            </section>
            <section className="bg-[url('../assets/images/gallery/banner_2.jpg')] h-2/5 bg-center bg-cover shadow-sm border-t-stone-300 border-r-stone-300 border-t-[3px]"></section>
          </article>

          <section className="grid grid-cols-2 h-[200px] md:hidden">
            <div className="bg-[url('../assets/images/gallery/duy2.jpg')] bg-cover bg-center shadow-sm border-r-stone-300 border-r-2"></div>
            <div className="bg-[url('../assets/images/gallery/minh.jpg')] bg-cover bg-center shadow-sm border-r-stone-300 "></div>
          </section>

          <article className="flex flex-col gap-10 xl:gap-16 justify-center items-center py-16 md:py-10 xl:py-16">
            <div className="bg-slate-100 rounded-2xl drop-shadow-md border border-stone-300 max-md:mx-6 max-lg:mx-8 max-xl:mx-10 xl:mx-12 2xl:w-3/4">
              <div className="text-2xl lg:text-3xl xl:text-[2.5rem] font-semibold p-4 pl-7 lg:pl-8 lg:p-5 xl:pl-12 xl:p-7 rounded-2xl gradient text-slate-100 shadow-inner">
                Sứ mệnh
              </div>
              <div className="xl:p-12 font-normal text-gray-600 p-5">
                <p className="text-base xl:text-xl lg:text-lg mb-5">
                  <span className="font-semibold text-red-600">Google </span>
                  <span className="font-semibold text-green-600">
                    Developer{" "}
                  </span>
                  <span className="font-semibold text-yellow-500">Groups </span>
                  <span className="font-semibold text-blue-600">
                    on Campus{" "}
                  </span>{" "}
                  là cầu nối giúp sinh viên thu hẹp khoảng cách giữa lý thuyết
                  và thực tiễn.
                </p>
                <p className="lg:text-lg xl:text-xl mb-5">
                  <FontAwesomeIcon
                    icon={faAngleRight}
                    className="mr-2 text-gray-500"
                    size="xs"
                  />
                  <span className="font-semibold">Sinh Viên : </span>Nâng cao
                  kiến thức, kĩ năng và mở rộng tầm nhìn về công nghệ.
                </p>
                <p className="mb-5 lg:text-lg xl:text-xl">
                  <FontAwesomeIcon
                    icon={faAngleRight}
                    className="mr-2 text-gray-500"
                    size="xs"
                  />
                  <span className="font-semibold">Cộng Đồng : </span>
                  Sinh viên sử dụng các kỹ năng được hỗ trợ mạnh mẽ từ Google để
                  giải quyết các vấn đề về mà doanh nghiệp, địa phương đang gặp
                  phải.
                </p>
              </div>
            </div>

            <Image src={g1} alt="gallery 1" className="md:hidden" />

            <div className="bg-slate-100 w-phone md:w-tablet lg:w-laptop xl:w-desktop 2xl:w-3/4 rounded-2xl drop-shadow-md border border-stone-300">
              <div className="text-2xl lg:text-3xl xl:text-[2.5rem] font-semibold pl-7 p-4 lg:pl-8 lg:p-5 xl:pl-12 xl:p-7 rounded-2xl gradient text-slate-100 shadow-inner">
                Lợi ích
              </div>
              <div className="lg:text-lg xl:text-xl xl:p-12 font-normal text-gray-600 py-3 px-5">
                <Accordion type="single" collapsible className="">
                  <AccordionItem value="item-1">
                    <AccordionTrigger className="hover:text-blue-500 text-left">
                      Môi trường chuyên nghiệp
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="lg:text-base xl:text-lg">
                        <FontAwesomeIcon
                          icon={faAngleRight}
                          className="mr-2 text-gray-500"
                          size="2xs"
                        />
                        Làm việc trong môi trường chuyên nghiệp trong câu lạc
                        bộ. GDG-HUST đề cao sự chuyên nghiệp, giao tiếp hiệu quả
                        và sự hỗ trợ đồng đội, tạo điều kiện cho sự phát triển
                        và thành công của mỗi thành viên trong cộng đồng.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger className="hover:text-blue-500">
                      Mở rộng kết nối
                    </AccordionTrigger>
                    <AccordionContent className="lg:text-base xl:text-lg">
                      <p className="mb-3">
                        <FontAwesomeIcon
                          icon={faAngleRight}
                          className="mr-2 text-gray-500"
                          size="2xs"
                        />
                        Mở rộng mạng lưới liên kết và tận dụng cơ hội hợp tác
                        chặt chẽ với các cộng đồng và các chuyên gia hàng đầu từ
                        Google như các nhóm phát triển cộng đồng (GDG), các
                        chuyên gia phát triển Google (GDE) và các chuyên gia
                        khác trong lĩnh vực.
                      </p>
                      <p>
                        <FontAwesomeIcon
                          icon={faAngleRight}
                          className="mr-2 text-gray-500"
                          size="2xs"
                        />
                        Tìm hiểu các hoạt động về chủ đề kỹ thuật (Web, App,
                        AI/ML, Cloud) thông qua hội thảo, workshop và hoạt động
                        xây dựng dự án.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger className="hover:text-blue-500">
                      Xây dựng giải pháp
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="lg:text-base xl:text-lg">
                        <FontAwesomeIcon
                          icon={faAngleRight}
                          className="mr-2 text-gray-500"
                          size="2xs"
                        />
                        Sử dụng kiến thức và mối quan hệ mới của bạn để đưa ra
                        những giải pháp đột phá và sáng tạo cho các thách thức
                        doanh nghiệp.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-4">
                    <AccordionTrigger className="hover:text-blue-500">
                      Nâng cao kĩ năng
                    </AccordionTrigger>
                    <AccordionContent className="lg:text-base xl:text-lg">
                      <p className="mb-3">
                        <FontAwesomeIcon
                          icon={faAngleRight}
                          className="mr-2 text-gray-500"
                          size="2xs"
                        />
                        Nâng cao kỹ năng công nghệ - Code, giải quyết vấn đề,
                        quản lý dự án.
                      </p>
                      <p>
                        <FontAwesomeIcon
                          icon={faAngleRight}
                          className="mr-2 text-gray-500"
                          size="2xs"
                        />
                        Nâng cao kỹ năng mềm - làm việc nhóm, giao tiếp, tư duy
                        thiết kế.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </div>
          </article>
        </section>

        <section className="h-max py-16 bg-slate-50 flex flex-col items-center justify-center ">
          <PartnerSlide />
        </section>
      </main>
      <Footer />
    </>
  );
}
