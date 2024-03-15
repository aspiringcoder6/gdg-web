import type { Metadata } from "next";
import ContactForm from "@/app/comp/ContactForm/ContactForm";
import Image from "next/image";
import hero from "@/assets/image/hero.png";
import Link from "next/link";
import "@/app/contact/page.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faLocationArrow,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebook,
  faGoogle,
  faLinkedin,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import logo from "@/assets/image/logo.svg";
import "@/app/comp/Footer/Footer.css";
import { Button } from "@/components/ui/button";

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
      <article className="h-[600px] text-xl px-32 py-12 grid grid-cols-2">
        <section>
          <h1 className="text-5xl font-semibold mb-4">Liên hệ với chúng tôi</h1>
          <ContactForm />
        </section>
        <section className="flex items-center justify-end">
          <Image src={hero} alt="hero" className="w-5/6" />
        </section>
      </article>
      <article className="h-[180px] bg-blue-600">
        <div className="flex flex-col">
          <h1 className="text-center mx-auto my-4 text-3xl text-white pb-3 pt-3">
            Kết nối với chúng tôi
          </h1>
          <section className="mb-10 mx-auto text-gray-500 max-md:text-center">
            <div className="flex text-xl gap-5">
              <Button
                className=" py-6 px-6 mr-5 rounded-xl text-xl bg-white hover:bg-blue-100"
                asChild
              >
                <Link
                  href="https://gdsc.community.dev/hanoi-university-of-science-technology-hust/"
                  className=" mr-5 flex items-center text-gray-700"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faGoogle} className="mr-5" />
                  <h1>Google</h1>
                </Link>
              </Button>

              <Button
                className="py-6 px-6 mr-5 rounded-xl text-xl bg-white hover:bg-blue-100"
                asChild
              >
                <Link
                  href="https://www.facebook.com/gdsc.hust"
                  className=" flex items-center text-gray-700"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faFacebook} className="mr-5" />
                  <h1>Facebook</h1>
                </Link>
              </Button>
              <Button
                className="py-6 px-6 mr-5 rounded-xl text-xl bg-white hover:bg-blue-100"
                asChild
              >
                <Link
                  href="https://www.linkedin.com/company/gdsc-hust/mycompany/"
                  className=" flex items-center text-gray-700"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faLinkedin} className="mr-5" />
                  <h1>LinkedIn</h1>
                </Link>
              </Button>
              <Button
                className="py-6 px-6 mr-5 rounded-xl text-xl bg-white hover:bg-blue-100"
                asChild
              >
                <Link
                  href="https://www.youtube.com/@gdsc-hanoiuniversityofscie5925"
                  className="flex items-center text-gray-700"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faYoutube} className="mr-5" />
                  <h1>Youtube</h1>
                </Link>
              </Button>
            </div>
          </section>
        </div>
      </article>
      <footer>
        <div className="border-t-2 border-gray-300">
          <div className="max-w-screen-xl mx-auto">
            <div className="grid grid-cols-2 gap-2 justify-center font-normal">
              <section className="mt-5 flex flex-row">
                <Link href="/">
                  <Image
                    src={logo}
                    alt="logo"
                    width={150}
                    className="md:-ml-3 mb-5"
                  />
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

              <section className="mt-5">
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
