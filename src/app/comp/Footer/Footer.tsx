import "./Footer.css";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faGoogle,
  faLinkedin,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import logo from "@/assets/images/logos/short_logo.svg";
import { faLocationArrow } from "@fortawesome/free-solid-svg-icons";

export default function Footer() {
  const curr_year = new Date().getFullYear();

  return (
    <footer>
      <div className="p-12 border-t-2 border-gray-300">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-2 font-normal min-[1600px]:px-10 2xl:px-32">
            <section className="mb-6 mx-auto">
              <Link href="/">
                <Image
                  src={logo}
                  alt="logo"
                  width={300}
                  className="md:-ml-3 mb-4"
                />
              </Link>
            </section>

            <section className="mb-10 max-md:text-center lg:max-xl:col-span-2">
              <h1 className="text-xl text-gray-500 font-semibold">Liên hệ</h1>{" "}
              <br></br>
              <div className="grid lg:max-xl:grid-cols-2 lg:max-xl:gap-y-2">
                <h2 className="mb-3">
                  <p className="text-gray-600">Số điện thoại: </p> 037 838 3131
                </h2>
                <h2 className="mb-3">
                  <p className="text-gray-600">Email: </p>{" "}
                  dsc.hust.2020@gmail.com
                </h2>
                <h2 className="mb-3">
                  <p className="text-gray-600">Thời gian hoạt động: </p> Thứ Hai
                  - Thứ Sáu | 8 AM - 11 PM
                </h2>
                <h2 className="mb-3">
                  <p className="text-gray-600">Địa chỉ: </p> Số 01, Đại Cồ Việt,
                  Hai Bà Trưng, Hà Nội
                </h2>
              </div>
            </section>

            <section className="mb-10 max-xl:mx-auto max-md:text-center">
              <h1 className="text-xl text-gray-500 font-semibold">
                Truy cập nhanh
              </h1>
              <br></br>
              <ul>
                <Link href="/about">
                  <li className="mb-1.5 group hover:text-blue-500 hover:font-semibold transition-all ease-in-out">
                    <FontAwesomeIcon
                      icon={faLocationArrow}
                      className="rotate-45 mr-0.5 text-stone-400 group-hover:text-blue-500"
                      size="xs"
                    />
                    <span className="ml-1.5">Về chúng tôi</span>
                  </li>
                </Link>
                {/*<Link href="/">
                  <li className="mb-1 hover:text-blue-500">{`>`} Thành viên</li>
                </Link>
                <Link href="/">
                  <li className="mb-1 hover:text-blue-500">{`>`} Sự kiện</li>
                </Link>
                <Link href="/">
                  <li className="mb-1 hover:text-blue-500">{`>`} Blogs</li>
                </Link>*/}
                <Link href="/">
                  <li className="mb-1.5 group hover:text-blue-500 hover:font-semibold transition-all ease-in-out">
                    <FontAwesomeIcon
                      icon={faLocationArrow}
                      className="rotate-45 mr-0.5 text-stone-400 group-hover:text-blue-500"
                      size="xs"
                    />
                    <span className="ml-1.5">Liên hệ</span>
                  </li>
                </Link>
              </ul>
            </section>

            <div className="grid md:max-xl:grid-cols-2 md:max-xl:col-span-2">
              <section className="mb-10 max-md:mx-auto text-gray-500 max-md:text-center md:max-lg:pl-8">
                <h1 className="text-xl font-semibold">Liên kết</h1> <br></br>
                <div className="flex text-xl gap-5">
                  <Link
                    href="https://gdsc.community.dev/hanoi-university-of-science-technology-hust/"
                    className="hover:text-blue-500"
                    target="_blank">
                    <FontAwesomeIcon icon={faGoogle} />
                  </Link>
                  <Link
                    href="https://www.facebook.com/gdsc.hust"
                    className="hover:text-blue-500"
                    target="_blank">
                    <FontAwesomeIcon icon={faFacebookF} />
                  </Link>
                  <Link
                    href="https://www.linkedin.com/company/gdsc-hust/mycompany/"
                    className="hover:text-blue-500"
                    target="_blank">
                    <FontAwesomeIcon icon={faLinkedin} />
                  </Link>
                  <Link
                    href="https://www.youtube.com/@gdsc-hanoiuniversityofscie5925"
                    className="hover:text-blue-500"
                    target="_blank">
                    <FontAwesomeIcon icon={faYoutube} />
                  </Link>
                </div>
              </section>

              <section className="mb-10 max-lg:mx-auto">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14898.762303292177!2d105.845658!3d21.005037!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ad5569f4fbf1%3A0x5bf30cadcd91e2c3!2zQ-G7lW5nIFRy4bqnbiDEkOG6oWkgTmdoxKlhIC0gxJDhuqFpIEjhu41jIELDoWNoIEtob2EgSMOgIE7hu5lp!5e0!3m2!1svi!2sus!4v1709368079475!5m2!1svi!2sus"
                  className="border-none rounded-2xl -ml-2 lg:max-xl:-ml-16 md:max-lg:ml-2 w-[18.5rem] h-[12.5rem] lg:w-[22.5rem] lg:h-[16rem] shadow-md md:max-lg:col-span-2"
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </section>
            </div>
          </div>
        </div>
      </div>

      <section className="w-3/4 lg:w-3/5 lg:px-20 border-t-2 border-stone-300 mx-auto">
        <div className="max-w-7xl py-4 font-normal text-center">
          <p>
            Copyright © {curr_year}
            <span className="font-semibold text-red-600"> GDSC-HUST</span>.{" "}
            <br className="md:hidden" />
            All Rights Reserved.
          </p>
        </div>
      </section>
    </footer>
  );
}
