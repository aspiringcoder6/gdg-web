import ContactForm from "@/app/comp/ContactForm/ContactForm";
import "@/app/comp/Footer/Footer.css";
import "@/app/contact/page.scss";
import logo from "@/assets/images/logos/short_logo.svg";
import parabol from "@/assets/images/banners/parabola.svg";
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
import { openGraph } from "@/data/metadata";

export const metadata: Metadata = {
  title: "Liên hệ | GDSC-HUST",
  openGraph: openGraph("Liên hệ"),
};

export default function Contact() {
  const curr_year = new Date().getFullYear();
  const api_key = process.env.MAPS_API_KEY as string;

  return (
    <main className="h-full">
      <section className="banner-contact">
        <div
          className="w-2/3 xl:w-3/4 max-xl:px-8 pl-10 md:max-xl:pl-16 pb-10 md:pb-12 xl:pb-[3.5rem] relative laptop:left-20 xl:left-0 text-stone-50"
          data-aos=/*"fade-left"*/ "">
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
      <article className="h-max text-xl md:py-12 xl:py-20 bg-slate-50 lg:bg-[url('../assets/images/banners/banner-3.png')] bg-contain 2xl:bg-cover bg-no-repeat phone-s:bg-none">
        <div className="mx-auto md:rounded-2xl md:px-12 xl:px-20 bg-white md:drop-shadow-md border border-stone-300 min-[1600px]:w-2/3 2xl:w-[55%] lg:w-[70%] md:w-3/4 px-5">
          <section>
            <h1 className="xl:text-6xl lg:text-5xl md:text-[2.5rem] font-semibold mb-8 pt-8 text-gray-600 text-center phone-m:text-3xl phone-s:text-[1.75rem]">
              Liên hệ
              <span className="text-red-600"> G</span>
              <span className="text-green-600">D</span>
              <span className="text-yellow-500">S</span>
              <span className="text-blue-600">C</span>
              <span className="text-red-600">-HUST</span>
            </h1>
            <ContactForm />
          </section>
          <hr className="border-t-2 border-stone-400 mt-10 mb-8 md:mb-10" />
          <div className="w-max min-[1200px]:grid grid-cols-2 min-[1200px]:gap-x-[4.5rem] xl:gap-x-24 min-[1600px]:gap-x-32 2xl:gap-x-44 xl:gap-y-10 justify-center flex-col flex gap-y-5 lg:gap-y-7 md:mx-auto">
            <div className="flex gap-8 lg:text-xl w-max text-base md:text-lg">
              <FontAwesomeIcon
                icon={faClock}
                className="text-red-600"
                size="lg"
              />
              <p className="text-gray-700">Thứ Hai - Thứ Sáu | 8 AM - 11 PM</p>
            </div>
            <div className="flex gap-8 lg:text-xl w-max text-base md:text-lg">
              <FontAwesomeIcon
                icon={faPhone}
                className="text-green-600"
                size="lg"
              />
              <p className="text-gray-700">037 838 3131</p>
            </div>
            <div className="flex gap-8 lg:text-xl w-max text-base md:text-lg">
              <FontAwesomeIcon
                icon={faLocationDot}
                className="text-blue-600"
                size="xl"
              />
              <p className="leading-8 -mt-1 text-gray-700">
                Đại học Bách Khoa Hà Nội <br className="" /> Số 01, Đại Cồ Việt,
                Hai Bà Trưng,
                <br className="phone-l:hidden min-[1200px]:max-xl:block" /> Hà
                Nội
              </p>
            </div>
            <div className="flex gap-8 lg:text-xl w-max text-base md:text-lg">
              <FontAwesomeIcon
                icon={faEnvelope}
                className="text-yellow-500"
                size="lg"
              />
              <p className="text-gray-700">
                dsc.hust.2020@gmail
                <br className="hidden" />
                .com
              </p>
            </div>
          </div>
          <Image
            src={parabol}
            alt="parabol"
            className="mt-10 md:mt-12 xl:mt-16 mx-auto"
          />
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
      <article className="h-max bg-blue-600 pt-7 pb-10 px-6">
        <div className="">
          <h1 className="text-center mx-auto xl:text-3xl text-white phone-s:text-2xl max-md:mb-8 mb-5 phone-m:text-2xl font-semibold">
            Kết nối với chúng tôi
          </h1>
          <section className="mx-auto text-gray-500 max-md:text-center px-1 phone-l:px-4">
            <div className="grid grid-cols-2 md:flex text-xl max-md:gap-y-5 gap-x-6 md:justify-center">
              <Button
                className="xl:py-6 xl:px-6 xl:mr-5 rounded-xl xl:text-xl phone-m:py-4 phone-s:text-base text-blue-600/85 font-semibold bg-stone-100 hover:bg-blue-100"
                asChild>
                <Link
                  href="https://gdsc.community.dev/hanoi-university-of-science-technology-hust/"
                  className="flex items-center
                  phone-m:max-sm:mr-0"
                  target="_blank">
                  <Image
                    src={GoogleIcon}
                    alt="Google"
                    className="mr-3 xl:w-7 phone-s:w-5 phone-m:w-6"
                  />
                  <h1>Google</h1>
                </Link>
              </Button>

              <Button
                className="xl:py-6 xl:px-6 xl:mr-5 sm:mr-0 rounded-xl xl:text-xl sm:py-4 sm:px-4 phone-m:py-4 phone-m:px-3 phone-s:text-base text-blue-600/85 font-semibold bg-stone-100 hover:bg-blue-100"
                asChild>
                <Link
                  href="https://www.facebook.com/gdsc.hust"
                  className=" flex items-center"
                  target="_blank">
                  <Image
                    src={FacebookIcon}
                    alt="Facebook"
                    className="mr-3 xl:w-7 phone-s:w-5 phone-m:w-6"
                  />
                  <h1>Facebook</h1>
                </Link>
              </Button>
              <Button
                className="xl:py-6 xl:px-6 xl:mr-5 sm:mr-0 rounded-xl xl:text-xl sm:py-4 sm:px-4 phone-m:py-4 phone-m:px-3 phone-s:text-base text-blue-600/85 font-semibold bg-stone-100 hover:bg-blue-100"
                asChild>
                <Link
                  href="https://www.linkedin.com/company/gdsc-hust/mycompany/"
                  className="flex items-center"
                  target="_blank">
                  <Image
                    src={LinkedInIcon}
                    alt="LinkedIn"
                    className="mr-3 xl:w-7 phone-s:w-5 phone-m:w-6"
                  />
                  <h1>LinkedIn</h1>
                </Link>
              </Button>
              <Button
                className="xl:py-6 xl:px-6 xl:mr-5 sm:mr-0 rounded-xl xl:text-xl sm:py-4 sm:px-4 phone-m:py-4 phone-m:px-3 phone-s:text-base text-blue-600/85 font-semibold bg-stone-100 hover:bg-blue-100"
                asChild>
                <Link
                  href="https://www.youtube.com/@gdsc-hanoiuniversityofscie5925"
                  className="flex items-center"
                  target="_blank">
                  <Image
                    src={YoutubeIcon}
                    alt="Youtube"
                    className="mr-3 xl:w-7 phone-s:w-5 phone-m:w-6"
                  />
                  <h1>Youtube</h1>
                </Link>
              </Button>
            </div>
          </section>
        </div>
      </article>
      <footer className="py-5 max-md:py-7 border-t-2 border-gray-300">
        <div className="max-w-screen-xl mx-auto">
          <div className="font-normal md:flex md:justify-between md:px-4 lg:px-8 xl:px-28">
            <section className=" flex items-center max-md:flex-col gap-4">
              <Link href="/">
                <Image
                  src={logo}
                  alt="logo"
                  className="xl:w-44 sm:w-56 md:w-40 phone-s:w-56"
                />
              </Link>
              <div className="flex gap-6 items-center">
                <Link href="/">
                  <li className="hover:text-blue-500 transition-all ease-in-out md:max-lg:text-sm text-base text-gray-500 font-medium">
                    <span className="">Trang chủ</span>
                  </li>
                </Link>
                <Link href="/about">
                  <li className="hover:text-blue-500 transition-all ease-in-out md:max-lg:text-sm text-base text-gray-500 font-medium">
                    <span className="xl:ml-1.5 sm:ml-0 phone-m:ml-0">
                      Về chúng tôi
                    </span>
                  </li>
                </Link>
              </div>
            </section>

            <section className="max-md:mt-5 flex items-center justify-center">
              <div className="max-w-7xl font-medium xl:text-right text-center md:max-lg:text-sm lg:xl:text-base text-gray-700">
                <p>
                  Copyright © {curr_year}
                  <span className="font-semibold text-red-600"> GDSC-HUST</span>
                  . <br className="md:hidden" />
                  All Rights Reserved.
                </p>
              </div>
            </section>
          </div>
        </div>
      </footer>
    </main>
  );
}
