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
          className="w-2/3 xl:w-3/4 max-xl:px-8 pl-10 md:max-xl:pl-16 pb-10 md:pb-12 xl:pb-[3.5rem] relative laptop:left-20 xl:left-0 text-stone-50"
          data-aos=/*"fade-left"*/ ""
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
      <article className="h-max text-xl py-10 bg-slate-50 xl:bg-[url('../assets/images/banners/banner-3.png')] lg:bg-[url('../assets/images/banners/banner-3.png')] lg:bg-auto bg-no-repeat xl:bg-contain sm:bg-none phone-m:bg-none min-[1880px]:bg-cover phone-s:max-sm:py-0">
        <div
          className="mx-auto pb-20 rounded-2xl px-20 bg-white xl:bg-[url('../assets/images/banners/parabola.svg')] lg:bg-[url('../assets/images/banners/parabola.svg')] bg-no-repeat bg-bottom bg-auto bg-opacity-90 drop-shadow-md border border-stone-300 sm:w-[80%] sm:bg-none phone-m:bg-none xl:w-[60%] lg:w-[65%] md:w-[70%] phone-s:max-phone-l:px-5 phone-s:max-phone-l:border-none phone-m:max-sm:border-none phone-s:max-phone-l:rounded-none
          phone-m:max-sm:rounded-none"
        >
          <section>
            <h1 className="xl:text-6xl lg:text-5xl md:text-4xl font-semibold mb-8 pt-8 text-gray-600 text-center sm:text-3xl phone-m:text-3xl phone-s:text-2xl">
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
            <div className="lg:flex xl:grid grid-cols-2 gap-x-64 xl:gap-y-12 justify-center border-t-2 border-stone-400 pt-12 xl:mb-52 lg:mb-[17rem] sm:flex flex-col sm:gap-y-5 sm:mb-[-5rem] phone-m:flex phone-m:gap-y-5 phone-s:max-phone-l:mb-[-5rem] lg:items-center sm:items-center">
              <div
                className="flex gap-8 xl:text-xl min-[1440px]:max-[1600px]:text-lg sm:text-base phone-m:text-base
              phone-s:text-sm w-max phone-s:max-phone-m:mb-6"
              >
                <FontAwesomeIcon
                  icon={faClock}
                  className="text-red-600"
                  size="lg"
                />
                <p className="text-gray-700">
                  Thứ Hai - Thứ Sáu | 8 AM - 11 PM
                </p>
              </div>
              <div className="flex gap-8 xl:text-xl sm:text-base phone-m:text-base w-max min-[1440px]:max-[1600px]:text-lg phone-s:text-sm phone-s:max-phone-m:mb-6">
                <FontAwesomeIcon
                  icon={faPhone}
                  className="text-green-600"
                  size="lg"
                />
                <p className="text-gray-700">037 838 3131</p>
              </div>
              <div className="flex gap-8 xl:text-xl sm:text-base phone-m:text-base w-max md:max-lg:text-center min-[1440px]:max-[1600px]:text-lg phone-s:text-sm phone-s:max-phone-m:mb-6">
                <FontAwesomeIcon
                  icon={faLocationDot}
                  className="text-blue-600"
                  size="xl"
                />
                <p className="leading-8 -mt-1 text-gray-700">
                  Đại học Bách Khoa Hà Nội <br className="md:max-xl:hidden" />{" "}
                  Số 01, Đại Cồ Việt, Hai Bà Trưng,
                  <br className="lg:max-xl:hidden" /> Hà Nội
                </p>
              </div>
              <div className="flex gap-8 xl:text-xl sm:text-base phone-m:text-base w-max min-[1440px]:max-[1600px]:text-lg phone-s:text-sm">
                <FontAwesomeIcon
                  icon={faEnvelope}
                  className="text-yellow-500"
                  size="lg"
                />
                <p className="text-gray-700">
                  dsc.hust.2020@gmail
                  <br className="min-[1600px]:max-2xl:hidden phone-s:max-[1440px]:hidden" />
                  .com
                </p>
              </div>
            </div>
            <section className="mt-12 grid grid-cols-2"></section>
          </section>
        </div>
      </article>
      <div>
        <GoogleMapsEmbed
          id="GDSC_Contact_Location"
          mode="place"
          apiKey={api_key}
          q="Cổng+Trần+Đại+Nghĩa+-+Đại+Học+Bách+Khoa+Hà+Nội"
          allowfullscreen={true}
        />
      </div>
      <article className="h-[180px] bg-blue-600 phone-s:max-phone-l:h-[350px] phone-m:max-sm:h-[350px]">
        <div className="flex phone-s:max-2xl:flex-col">
          <h1 className="text-center mx-auto my-4 xl:text-3xl text-white pb-3 pt-3 sm:text-2xl phone-m:text-2xl">
            Kết nối với chúng tôi
          </h1>
          <section className="mb-10 mx-auto text-gray-500 max-md:text-center">
            <div className="flex text-xl gap-5 phone-s:max-phone-l:flex-col phone-m:max-sm:flex-col justify-center">
              <Button
                className="xl:py-6 xl:px-6 xl:mr-5 phone-m:mr-0 sm:mr-0 rounded-xl xl:text-xl sm:py-4 sm:px-4 sm:text-base phone-m:py-4 phone-m:max-sm:px-10 phone-m:text-base text-blue-600/85 font-semibold bg-stone-100 hover:bg-blue-100"
                asChild
              >
                <Link
                  href="https://gdsc.community.dev/hanoi-university-of-science-technology-hust/"
                  className=" mr-5 flex items-center phone-s:max-phone-l:mr-0
                  phone-m:max-sm:mr-0"
                  target="_blank"
                >
                  <Image
                    src={GoogleIcon}
                    alt="Google"
                    className="mr-3 xl:w-7 sm:w-5 phone-s:max-phone-l:w-5
                    phone-m:max-sm:w-5"
                  />
                  <h1>Google</h1>
                </Link>
              </Button>

              <Button
                className="xl:py-6 xl:px-6 xl:mr-5 sm:mr-0 rounded-xl xl:text-xl sm:py-4 sm:px-4 sm:text-base phone-m:py-4 phone-m:px-3 phone-m:text-base text-blue-600/85 font-semibold bg-stone-100 hover:bg-blue-100"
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
                    className="mr-3 xl:w-7 sm:w-5 phone-s:max-phone-l:w-5
                    phone-m:max-sm:w-5"
                  />
                  <h1>Facebook</h1>
                </Link>
              </Button>
              <Button
                className="xl:py-6 xl:px-6 xl:mr-5 sm:mr-0 rounded-xl xl:text-xl sm:py-4 sm:px-4 sm:text-base phone-m:py-4 phone-m:px-3 phone-m:text-base text-blue-600/85 font-semibold bg-stone-100 hover:bg-blue-100"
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
                    className="mr-3 xl:w-7 sm:w-5 phone-s:max-phone-l:w-5
                    phone-m:max-sm:w-5"
                  />
                  <h1>LinkedIn</h1>
                </Link>
              </Button>
              <Button
                className="xl:py-6 xl:px-6 xl:mr-5 sm:mr-0 rounded-xl xl:text-xl sm:py-4 sm:px-4 sm:text-base phone-m:py-4 phone-m:px-3 phone-m:text-base text-blue-600/85 font-semibold bg-stone-100 hover:bg-blue-100"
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
                    className="mr-3 xl:w-7 sm:w-5 phone-s:max-phone-l:w-5
                    phone-m:max-sm:w-5"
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
            <div
              className="md:max-xl:grid
            xl:grid grid-cols-2 gap-2 justify-center font-normal"
            >
              <section
                className="mt-5 flex items-center md:max-xl:flex-row md:max-xl:justify-start
              xl:flex-row xl:justify-start sm:flex-col phone-m:flex-col phone-s:flex-col gap-4"
              >
                <Link href="/">
                  <Image
                    src={logo}
                    alt="logo"
                    className="xl:w-44 sm:w-56 phone-m:w-56 md:w-40 phone-s:w-52"
                  />
                </Link>
                <Link href="/">
                  <li className="hover:text-blue-500 transition-all ease-in-out xl:ml-10 xl:text-base sm:text-lg sm:ml-0 phone-m:text-lg phone-m:ml-0 phone-s:text-lg phone-s:ml-0 lg:text-base md:text-base text-gray-700">
                    <span className="xl:ml-1.5 sm:ml-0 phone-s:max-md:hover:font-semibold phone-s:max-md:transition-all phone-s:max-md:ease-in-out">
                      Trang chủ
                    </span>
                  </li>
                </Link>
                <Link href="/about">
                  <li className="group hover:text-blue-500 transition-all ease-in-out xl:ml-10 lg:text-base xl:text-base sm:text-lg sm:ml-0 phone-m:text-lg phone-m:ml-0 phone-s:text-lg phone-s:ml-0 md:text-base text-gray-700">
                    <span className="xl:ml-1.5 sm:ml-0 phone-m:ml-0 phone-s:max-md:hover:font-semibold phone-s:max-md:transition-all phone-s:max-md:ease-in-out">
                      Về chúng tôi
                    </span>
                  </li>
                </Link>
              </section>

              <section className="mt-5 flex items-center md:max-xl:justify-end xl:justify-end sm:justify-center phone-m: justify-center">
                <div className="max-w-7xl font-normal xl:text-right sm:text-center phone-s:max-phone-l:text-center md:max-lg:text-sm lg:xl:text-base text-gray-700">
                  <p>
                    Copyright © {curr_year}
                    <span className="font-semibold text-red-600">
                      {" "}
                      GDSC-HUST
                    </span>
                    . <br className="md:hidden sm:hidden phone-m:hidden" />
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
