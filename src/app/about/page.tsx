import type { Metadata } from "next";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import "@/app/about/page.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import Footer from "@/app/comp/Footer/Footer";
import PartnerSlide from "../comp/Homepage/Carousel/AboutSlide";

export const metadata: Metadata = {
  title: "Về chúng tôi | GDSC-HUST",
};

export default function Page() {
  return (
    <>
      <main>
        <section className="banner">
          <div
            className="w-2/3 px-8 relative top-16 text-stone-50"
            data-aos="fade-left">
            <h1>Về chúng tôi</h1>
            <section className="banner-link">
              <Link href="/" className="mr-2 hover:text-blue-400">
                Trang chủ
              </Link>
              <FontAwesomeIcon icon={faAngleRight} className="mx-2" size="xs" />
              <span className="ml-2">Về chúng tôi</span>
            </section>
          </div>
        </section>

        <section className="flex justify-center items-center h-[650px] bg-slate-50 bg-[url('../assets/image/banner-4.png')] bg-no-repeat bg-cover bg-[right_0rem_top_-22rem]">
          <div className="flex flex-col text-center">
            <h1
              className="text-8xl font-semibold mb-20 text-gray-800"
              data-aos="zoom-in-down">
              Giới thiệu
            </h1>
            <div className="w-7/12 mx-auto bg-slate-50" data-aos="zoom-in">
              <p className="text-2xl font-normal mb-10 text-gray-600">
                <span className="font-semibold text-red-600">Google </span>
                <span className="font-semibold text-green-600">Developer </span>
                <span className="font-semibold text-yellow-500">Student </span>
                <span className="font-semibold text-blue-600">Clubs </span>
                là một cộng đồng năng động và đa dạng, được tạo ra để kết nối và
                truyền cảm hứng cho những sinh viên tại các trường Đại học trên
                toàn quốc, những người sở hữu niềm đam mê sâu sắc đối với công
                nghệ và ham muốn khám phá những xu hướng và đổi mới công nghệ
                toàn cầu.
              </p>
              <p className="text-2xl font-normal text-gray-600">
                Được sự ủng hộ và đồng hành của Google, mục tiêu chính của chúng
                tôi là xây dựng các câu lạc bộ tại các trường Đại học, tập trung
                vào việc tìm ra các giải pháp sáng tạo và hiệu quả cho những
                thách thức và vấn đề mà cộng đồng đang phải đối mặt.
              </p>
            </div>
          </div>
        </section>
        <section className="h-[8px] grid grid-cols-4 justify-center">
          <div className="bg-blue-500"></div>
          <div className="bg-red-500"></div>
          <div className="bg-yellow-500"></div>
          <div className="bg-green-500"></div>
        </section>

        <section className="grid grid-cols-2 h-max text-7xl">
          <article className="h-full ">
            <section className="grid grid-cols-2 h-3/5">
              <div className="bg-[url('../assets/image/duy2.jpg')] bg-cover bg-center shadow-sm border-r-stone-300 border-r-2"></div>
              <div className="bg-[url('../assets/image/minh.jpg')] bg-cover bg-center shadow-sm border-r-stone-300 "></div>
            </section>
            <section className="bg-[url('../assets/image/banner_2.jpg')] h-2/5 bg-center bg-cover shadow-sm border-t-stone-300 border-r-stone-300 border-t-[3px]"></section>
          </article>

          <article className="flex flex-col gap-16 justify-center items-center py-20">
            <div className="bg-slate-100 w-9/12 rounded-2xl drop-shadow-md border border-stone-300 mx-auto">
              <div className="text-[2.5rem] font-semibold pl-12 p-7 rounded-2xl gradient text-slate-100 shadow-inner">
                Sứ mệnh
              </div>
              <div className="p-12 font-normal text-gray-600">
                <p className="text-xl mb-5">
                  <span className="font-semibold text-red-600">Google </span>
                  <span className="font-semibold text-green-600">
                    Developer{" "}
                  </span>
                  <span className="font-semibold text-yellow-500">
                    Student{" "}
                  </span>
                  <span className="font-semibold text-blue-600">Clubs </span> là
                  cầu nối giúp sinh viên thu hẹp khoảng cách giữa lý thuyết và
                  thực tiễn.
                </p>
                <p className="text-xl mb-5">
                  <FontAwesomeIcon
                    icon={faAngleRight}
                    className="mr-2 text-gray-500"
                    size="xs"
                  />
                  <span className="font-semibold">Sinh Viên : </span>Nâng cao
                  kiến thức, kĩ năng và mở rộng tầm nhìn về công nghệ.
                </p>
                <p className="mb-5 text-xl ">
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
            <div className="bg-slate-100 w-9/12 rounded-2xl drop-shadow-md border border-stone-300 mx-auto">
              <div className="text-[2.5rem] font-semibold pl-12 p-7 rounded-2xl gradient text-slate-100 shadow-inner">
                Lợi ích
              </div>
              <div className="text-xl p-12 font-normal text-gray-600">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger className="hover:text-blue-500">
                      Môi trường chuyên nghiệp
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-lg">
                        <FontAwesomeIcon
                          icon={faAngleRight}
                          className="mr-2 text-gray-500"
                          size="2xs"
                        />
                        Làm việc trong môi trường chuyên nghiệp trong câu lạc
                        bộ. GDSC đề cao sự chuyên nghiệp, giao tiếp hiệu quả và
                        sự hỗ trợ đồng đội, tạo điều kiện cho sự phát triển và
                        thành công của mỗi thành viên trong cộng đồng.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger className="hover:text-blue-500">
                      Mở rộng kết nối
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-lg mb-3">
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
                      <p className="text-lg">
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
                      <p className="text-lg">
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
                    <AccordionContent>
                      <p className="text-lg mb-3">
                        <FontAwesomeIcon
                          icon={faAngleRight}
                          className="mr-2 text-gray-500"
                          size="2xs"
                        />
                        Nâng cao kỹ năng công nghệ - Code, giải quyết vấn đề,
                        quản lý dự án.
                      </p>
                      <p className="text-lg">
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

        <section className="h-max py-16 bg-slate-100 flex flex-col items-center justify-center">
          <h1 className="text-5xl leading-tight lg:text-6xl font-semibold">
            Đối tác của <span className="text-blue-600">GDSC-HUST</span>
          </h1>
          <PartnerSlide />
        </section>
      </main>
      <Footer />
    </>
  );
}
