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
import logo from "@/assets/image/logo.png";
import demo from "@/assets/image/hero.png";
import logo2 from "@/assets/image/gdsc logo.svg";

export default function Footer() {
  return (
    <footer>
      <div className="p-12 border-t-2 border-gray-300">
        <div className="max-w-screen-2xl mx-auto ">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-2 font-normal">
            <div className="mb-10 mx-auto">
              <Link href="/">
                <Image src={logo2} alt="logo" width={300} />
              </Link>
            </div>

            <div className="mb-10 mx-auto">
              <div className="text-xl text-gray-500 font-semibold">Liên hệ</div>{" "}
              <br></br>
              <div className="mb-3">
                <p className="text-gray-600">Số điện thoại: </p> 037 838 3131
              </div>
              <div className="mb-3">
                <p className="text-gray-600">Thời gian hoạt động: </p> Thứ Hai -
                Thứ Sáu | 8 AM - 11 PM
              </div>
              <p className="text-gray-600">Địa chỉ: </p> Số 01, Đại Cồ Việt, Hai
              Bà Trưng, Hà Nội
            </div>
            <div className="mb-10 mx-auto">
              <div className="text-xl text-gray-500 font-semibold">
                Truy cập nhanh
              </div>{" "}
              <br></br>
              <ul>
                <Link href="/">
                  <li className="mb-1 hover:text-blue-500">
                    {`>`} Về chúng tôi
                  </li>
                </Link>
                <Link href="/">
                  <li className="mb-1 hover:text-blue-500">{`>`} Thành viên</li>
                </Link>
                <Link href="/">
                  <li className="mb-1 hover:text-blue-500">{`>`} Sự kiện</li>
                </Link>
                <Link href="/">
                  <li className="mb-1 hover:text-blue-500">{`>`} Blogs</li>
                </Link>
                <Link href="/">
                  <li className="mb-1 hover:text-blue-500">{`>`} Liên hệ</li>
                </Link>
              </ul>
            </div>

            <div className="mb-10 mx-auto text-gray-500">
              <div className="text-xl font-semibold">Liên kết</div> <br></br>
              <div className="flex justify-start text-xl">
                <Link
                  href="https://gdsc.community.dev/hanoi-university-of-science-technology-hust/"
                  className="hover:text-blue-500 mr-5"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faGoogle} />
                </Link>
                <Link
                  href="https://www.facebook.com/gdsc.hust"
                  className="hover:text-blue-500 mr-5"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faFacebookF} />
                </Link>
                <Link
                  href="https://www.linkedin.com/company/gdsc-hust/mycompany/"
                  className="hover:text-blue-500 mr-5"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </Link>
                <Link
                  href="https://www.youtube.com/@gdsc-hanoiuniversityofscie5925"
                  className="hover:text-blue-500 mr-5"
                  target="_blank">
                  <FontAwesomeIcon icon={faYoutube} />
                </Link>
              </div>
            </div>

            <div className="mb-10 mx-auto">
              <Image src={demo} alt="demo" width={300} />
            </div>
          </div>
        </div>
      </div>

      <div className="w-3/5 px-20 border-t-2 border-gray-200 ml-auto mr-auto">
        <div className="max-w-7xl flex flex-col sm:flex-row py-4 mx-auto justify-between items-center">
          <div className="mx-auto font-normal">
            <div className="text-center">
              <p>
                Copyright © 2024
                <span className="font-semibold"> GDSC-HUST</span>. All Rights
                Reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
