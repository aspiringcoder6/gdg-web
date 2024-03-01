"use client";

import "./NavBar.scss";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavBar() {
  const pathname = usePathname();

  return (
    <nav>
      <ul className="flex gap-12 text-2xl font-semibold tracking-[0.25px]">
        <li className="flex flex-col group">
          <Link href="/" className="link">
            Trang chủ
          </Link>
          <span
            className={`deco${
              pathname.match(/^\/$/g) ? " active" : " "
            } group-hover:w-1/2`}
          ></span>
        </li>
        <li className="flex flex-col group">
          <Link href="/about" className="link">
            Về chúng tôi
          </Link>
          <span
            className={`deco${
              pathname.includes("/about") ? " active" : " "
            } group-hover:w-1/2`}
          ></span>
        </li>
        <li className="flex flex-col group">
          <Link href="/contact" className="link">
            Liên hệ
          </Link>
          <span
            className={`deco${
              pathname.includes("/contact") ? " active" : " "
            } group-hover:w-1/2`}
          ></span>
        </li>
      </ul>
    </nav>
  );
}
