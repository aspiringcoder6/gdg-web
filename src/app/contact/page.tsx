import ContactForm from "@/app/comp/ContactForm/ContactForm";
import "@/app/comp/Footer/Footer.css";
import "@/app/contact/page.scss";
import hero from "@/assets/image/hero.png";
import logo from "@/assets/image/logo.svg";
import { Button } from "@/components/ui/button";
import GoogleIcon from "@/assets/image/Google.svg";
import FacebookIcon from "@/assets/image/Facebook.svg";
import LinkedInIcon from "@/assets/image/LinkedIn.svg";
import YoutubeIcon from "@/assets/image/YouTube.svg";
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

export const metadata: Metadata = {
  title: "Liên hệ | GDSC-HUST",
};

export default function Contact() {
  const curr_year = new Date().getFullYear();
  return (
    <main className="h-full">
      <section className="banner-contact">
        <div
          className="w-2/3 px-8 relative top-16 text-stone-50"
          data-aos="fade-left">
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
      <article className="h-max text-xl py-12 px-32">
        <div className="grid grid-cols-2 w-[90%] gap-28">
          <section>
            <h1 className="text-5xl font-semibold mb-4 text-blue-600/85">
              Liên hệ với chúng tôi
            </h1>
            <ContactForm />
          </section>
          <section className="pt-4">
            <div className="grid grid-cols-2 gap-32 gap-y-12 justify-center">
              <div className="flex gap-8 text-xl w-max">
                <FontAwesomeIcon
                  icon={faPhone}
                  className="text-red-600"
                  size="lg"
                />
                <p>037 838 3131</p>
              </div>
              <div className="flex gap-8 text-xl w-max">
                <FontAwesomeIcon
                  icon={faEnvelope}
                  className="text-green-600"
                  size="lg"
                />
                <p>dsc.hust.2020@gmail.com</p>
              </div>
              <div className="flex gap-8 text-xl w-max">
                <FontAwesomeIcon
                  icon={faClock}
                  className="text-yellow-500"
                  size="lg"
                />
                <p>Thứ Hai - Thứ Sáu | 8 AM - 11 PM</p>
              </div>
              <div className="flex gap-8 text-xl w-max">
                <FontAwesomeIcon
                  icon={faLocationDot}
                  className="text-blue-600"
                  size="xl"
                />
                <p className="leading-8 -mt-1">
                  Đại học Bách Khoa Hà Nội <br /> Số 01, Đại Cồ Việt, Hai Bà
                  Trưng, Hà Nội
                </p>
              </div>
            </div>
            <section className="mt-12 grid grid-cols-2">
              <div>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14898.762303292177!2d105.845658!3d21.005037!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ad5569f4fbf1%3A0x5bf30cadcd91e2c3!2zQ-G7lW5nIFRy4bqnbiDEkOG6oWkgTmdoxKlhIC0gxJDhuqFpIEjhu41jIELDoWNoIEtob2EgSMOgIE7hu5lp!5e0!3m2!1svi!2sus!4v1709368079475!5m2!1svi!2sus"
                  className="border-none rounded-2xl md:max-lg:ml-2 w-[18.5rem] h-[12.5rem] lg:w-[28rem] lg:h-[16rem] shadow-md md:max-lg:col-span-2"
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div>
                <Image src={hero} alt="form" width={400} className="ml-40" />
              </div>
            </section>
          </section>
        </div>
      </article>
      <article className="h-[180px] bg-blue-600">
        <div className="flex flex-col">
          <h1 className="text-center mx-auto my-4 text-3xl text-white pb-3 pt-3">
            Kết nối với chúng tôi
          </h1>
          <section className="mb-10 mx-auto text-gray-500 max-md:text-center">
            <div className="flex text-xl gap-5">
              <Button
                className=" py-6 px-6 mr-5 rounded-xl text-xl text-blue-600/85 font-semibold bg-stone-100 hover:bg-blue-100"
                asChild>
                <Link
                  href="https://gdsc.community.dev/hanoi-university-of-science-technology-hust/"
                  className=" mr-5 flex items-center"
                  target="_blank">
                  <Image
                    src={GoogleIcon}
                    alt="Google"
                    width={25}
                    className="mr-3"
                  />
                  <h1>Google</h1>
                </Link>
              </Button>

              <Button
                className="py-6 px-6 mr-5 rounded-xl text-xl text-blue-600/85 font-semibold bg-stone-100 hover:bg-blue-100"
                asChild>
                <Link
                  href="https://www.facebook.com/gdsc.hust"
                  className=" flex items-center"
                  target="_blank">
                  <Image
                    src={FacebookIcon}
                    alt="Facebook"
                    width={25}
                    className="mr-3"
                  />
                  <h1>Facebook</h1>
                </Link>
              </Button>
              <Button
                className="py-6 px-6 mr-5 rounded-xl text-xl text-blue-600/85 font-semibold bg-stone-100 hover:bg-blue-100"
                asChild>
                <Link
                  href="https://www.linkedin.com/company/gdsc-hust/mycompany/"
                  className=" flex items-center"
                  target="_blank">
                  <Image
                    src={LinkedInIcon}
                    alt="LinkedIn"
                    width={25}
                    className="mr-3"
                  />
                  <h1>LinkedIn</h1>
                </Link>
              </Button>
              <Button
                className="py-6 px-6 mr-5 rounded-xl text-xl text-blue-600/85 font-semibold bg-stone-100 hover:bg-blue-100"
                asChild>
                <Link
                  href="https://www.youtube.com/@gdsc-hanoiuniversityofscie5925"
                  className="flex items-center"
                  target="_blank">
                  <Image
                    src={YoutubeIcon}
                    alt="Youtube"
                    width={25}
                    className="mr-3"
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
            <div className="grid grid-cols-2 gap-2 justify-center font-normal">
              <section className="mt-5 flex items-center">
                <Link href="/">
                  <Image src={logo} alt="logo" width={200} className="" />
                </Link>
                <Link href="/about">
                  <li className="hover:text-blue-500 transition-all ease-in-out ml-10">
                    <span className="ml-1.5">Về chúng tôi</span>
                  </li>
                </Link>
                <Link href="/">
                  <li className="group hover:text-blue-500 transition-all ease-in-out ml-10">
                    <span className="ml-1.5">Liên hệ</span>
                  </li>
                </Link>
              </section>

              <section className="mt-5 flex items-center justify-end">
                <div className="max-w-7xl font-normal text-right">
                  <p>
                    Copyright © {curr_year}
                    <span className="font-semibold text-red-600">
                      {" "}
                      GDSC-HUST
                    </span>
                    . <br className="md:hidden" />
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
