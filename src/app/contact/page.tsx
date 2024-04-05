import ContactForm from "@/app/comp/ContactForm/ContactForm";
import "@/app/comp/Footer/Footer.css";
import "@/app/contact/page.scss";
import logo from "@/assets/images/logos/short_logo.svg";
import { Button } from "@/components/ui/button";
import GoogleIcon from "@/assets/images/icons/Google.svg";
import FacebookIcon from "@/assets/images/icons/Facebook.svg";
import LinkedInIcon from "@/assets/images/icons/LinkedIn.svg";
import YoutubeIcon from "@/assets/images/icons/YouTube.svg";
import {
  faAngleRight,
  faClock,
  faEnvelope,
  faLocationDot,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GoogleMapsEmbed } from "@next/third-parties/google";

export const metadata: Metadata = {
  title: "Liên hệ | GDSC-HUST",
};

export default function Contact() {
  const curr_year = new Date().getFullYear();
  const api_key = process.env.MAPS_API_KEY as string;

  return (
    <main className="h-full">
      <section className="banner-contact">
        <div
          className="w-2/3 px-8 relative top-16 text-stone-50"
          data-aos="fade-left"
        >
          <h1>Liên hệ</h1>
          <section className="banner-link">
            <Link href="/" className="mr-2 hover:text-orange-600">
              Trang chủ
            </Link>
            <FontAwesomeIcon icon={faAngleRight} className="mx-2" size="xs" />
            <span className="ml-2">Liên hệ</span>
          </section>
        </div>
      </section>
      <article className="h-max text-xl py-10 bg-slate-50 lg:bg-[url('../assets/image/banner-3.png')] bg-no-repeat bg-contain sm:bg-none">
        <div className="lg:w-[60%] mx-auto pb-20 rounded-2xl px-20 bg-white lg:bg-[url('../assets/image/parabola.svg')] bg-no-repeat bg-bottom bg-auto bg-opacity-90 drop-shadow-md border border-stone-300 sm:w-[80%] sm:bg-none">
          <section>
            <h1 className="lg:text-6xl font-semibold mb-8 pt-8 text-gray-600 text-center sm:text-3xl">
              Liên hệ
              <span className="text-red-600"> G</span>
              <span className="text-green-600">D</span>
              <span className="text-yellow-500">S</span>
              <span className="text-blue-600">C</span>
              <span className="text-red-600">-HUST</span>
            </h1>
            <ContactForm />
          </section>
          <section className="pt-12">
            <div className="lg:grid grid-cols-2 gap-x-64 lg:gap-y-12 justify-center border-t-2 border-stone-400 pt-12 lg:mb-52 sm:flex flex-col sm:gap-y-5 sm:mb-[-5rem]">
              <div className="flex gap-8 lg:text-xl sm:text-base w-max">
                <FontAwesomeIcon
                  icon={faClock}
                  className="text-red-600"
                  size="lg"
                />
                <p>Thứ Hai - Thứ Sáu | 8 AM - 11 PM</p>
              </div>
              <div className="flex gap-8 lg:text-xl sm:text-base w-max">
                <FontAwesomeIcon
                  icon={faPhone}
                  className="text-green-600"
                  size="lg"
                />
                <p>037 838 3131</p>
              </div>
              <div className="flex gap-8 lg:text-xl sm:text-base w-max">
                <FontAwesomeIcon
                  icon={faLocationDot}
                  className="text-blue-600"
                  size="xl"
                />
                <p className="leading-8 -mt-1">
                  Đại học Bách Khoa Hà Nội <br /> Số 01, Đại Cồ Việt, Hai Bà
                  Trưng,
                  <br /> Hà Nội
                </p>
              </div>
              <div className="flex gap-8 lg:text-xl sm:text-base w-max">
                <FontAwesomeIcon
                  icon={faEnvelope}
                  className="text-yellow-500"
                  size="lg"
                />
                <p>dsc.hust.2020@gmail.com</p>
              </div>
            </div>
            <section className="mt-12 grid grid-cols-2"></section>
          </section>
        </div>
      </article>
      <div>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14898.762303292177!2d105.845658!3d21.005037!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ad5569f4fbf1%3A0x5bf30cadcd91e2c3!2zQ-G7lW5nIFRy4bqnbiDEkOG6oWkgTmdoxKlhIC0gxJDhuqFpIEjhu41jIELDoWNoIEtob2EgSMOgIE7hu5lp!5e0!3m2!1svi!2sus!4v1709368079475!5m2!1svi!2sus"
          className="border-none md:max-lg:ml-2 w-[18.5rem] h-[12.5rem] lg:w-full lg:h-[25rem] shadow-md md:max-lg:col-span-2 sm:w-full sm:h-[15rem]"
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <article className="h-[180px] bg-blue-600">
        <div className="flex flex-col">
          <h1 className="text-center mx-auto my-4 lg:text-3xl text-white pb-3 pt-3 sm:text-2xl">
            Kết nối với chúng tôi
          </h1>
          <section className="mb-10 mx-auto text-gray-500 max-md:text-center">
            <div className="flex text-xl gap-5">
              <Button
                className="lg:py-6 lg:px-6 lg:mr-5 sm:mr-0 rounded-xl lg:text-xl sm:py-4 sm:px-4 sm:text-base text-blue-600/85 font-semibold bg-stone-100 hover:bg-blue-100"
                asChild
              >
                <Link
                  href="https://gdsc.community.dev/hanoi-university-of-science-technology-hust/"
                  className=" mr-5 flex items-center"
                  target="_blank"
                >
                  <Image
                    src={GoogleIcon}
                    alt="Google"
                    className="mr-3 lg:w-7 sm:w-5"
                  />
                  <h1>Google</h1>
                </Link>
              </Button>

              <Button
                className="lg:py-6 lg:px-6 lg:mr-5 sm:mr-0 rounded-xl lg:text-xl sm:py-4 sm:px-4 sm:text-base text-blue-600/85 font-semibold bg-stone-100 hover:bg-blue-100"
                asChild
              >
                <Link
                  href="https://www.facebook.com/gdsc.hust"
                  className=" flex items-center"
                  target="_blank"
                >
                  <Image
                    src={FacebookIcon}
                    alt="Facebook"
                    className="mr-3 lg:w-7 sm:w-5"
                  />
                  <h1>Facebook</h1>
                </Link>
              </Button>
              <Button
                className="lg:py-6 lg:px-6 lg:mr-5 sm:mr-0 rounded-xl lg:text-xl sm:py-4 sm:px-4 sm:text-base text-blue-600/85 font-semibold bg-stone-100 hover:bg-blue-100"
                asChild
              >
                <Link
                  href="https://www.linkedin.com/company/gdsc-hust/mycompany/"
                  className=" flex items-center"
                  target="_blank"
                >
                  <Image
                    src={LinkedInIcon}
                    alt="LinkedIn"
                    className="mr-3 lg:w-7 sm:w-5"
                  />
                  <h1>LinkedIn</h1>
                </Link>
              </Button>
              <Button
                className="lg:py-6 lg:px-6 lg:mr-5 sm:mr-0 rounded-xl lg:text-xl sm:py-4 sm:px-4 sm:text-base text-blue-600/85 font-semibold bg-stone-100 hover:bg-blue-100"
                asChild
              >
                <Link
                  href="https://www.youtube.com/@gdsc-hanoiuniversityofscie5925"
                  className="flex items-center"
                  target="_blank"
                >
                  <Image
                    src={YoutubeIcon}
                    alt="Youtube"
                    className="mr-3 lg:w-7 sm:w-5"
                  />
                  <h1>Youtube</h1>
                </Link>
              </Button>
            </div>
          </section>
        </div>
      </article>
      <footer className="pb-5">
        <div className="border-t-2 border-gray-300">
          <div className="max-w-screen-xl mx-auto">
            <div className="lg:grid grid-cols-2 gap-2 justify-center font-normal">
              <section className="mt-5 flex items-center lg:justify-start sm:flex flex-col gap-4">
                <Link href="/">
                  <Image src={logo} alt="logo" className="lg:w-44 sm:w-56" />
                </Link>
                <Link href="/">
                  <li className="hover:text-blue-500 transition-all ease-in-out lg:ml-10 lg:text-md sm:text-lg sm:ml-0">
                    <span className="lg:ml-1.5 sm:ml-0">Trang chủ</span>
                  </li>
                </Link>
                <Link href="/about">
                  <li className="group hover:text-blue-500 transition-all ease-in-out lg:ml-10 lg:text-md sm:text-lg sm:ml-0">
                    <span className="lg:ml-1.5 sm:ml-0">Về chúng tôi</span>
                  </li>
                </Link>
              </section>

              <section className="mt-5 flex items-center lg:justify-end sm:justify-center">
                <div className="max-w-7xl font-normal lg:text-right sm:text-center">
                  <p>
                    Copyright © {curr_year}
                    <span className="font-semibold text-red-600">
                      {" "}
                      GDSC-HUST
                    </span>
                    . <br className="md:hidden sm:hidden" />
                    All Rights Reserved.
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
