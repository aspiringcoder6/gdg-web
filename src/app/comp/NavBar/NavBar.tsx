"use client";

import "./NavBar.scss";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavBar() {
  const pathname = usePathname();
  return (
    <nav>
      <ul className="flex gap-10 text-2xl font-semibold tracking-[0.25px]">
        <li className="flex flex-col">
          <Link href="/">Trang chủ</Link>
          <span
            className={`deco${
              pathname.includes("/") ? " active" : " "
            } group-hover:w-full`}></span>
        </li>
        <li className="flex flex-col">
          <Link href="/about">Về chúng tôi</Link>
          <span
            className={`deco${
              pathname.includes("/about") ? " active" : " "
            } group-hover:w-full`}></span>
        </li>
        <li className="flex flex-col">
          <Link href="/contact">Liên hệ</Link>
          <span
            className={`deco${
              pathname.includes("/contact") ? " active" : " "
            } group-hover:w-full`}></span>
        </li>
      </ul>
    </nav>
  );
}
