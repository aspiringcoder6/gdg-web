"use client";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import "./NavBar.scss";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";

export function NavBar() {
  const pathname = usePathname();

  return (
    <nav className="max-lg:hidden h-full -mb-3">
      <ul className="flex gap-10 text-lg font-semibold tracking-[0.25px]">
        <li className="flex flex-col group">
          <Link
            href="/"
            className={`link${
              pathname.match(/^\/$/g) ? " text-blue-500" : " "
            }`}>
            Trang chủ
          </Link>
          <span
            className={`deco${
              pathname.match(/^\/$/g) ? " active" : " "
            } group-hover:w-2/3`}></span>
        </li>
        <li className="flex flex-col group">
          <Link
            href="/about"
            className={`link${
              pathname.includes("/about") ? " text-blue-500" : " "
            }`}>
            Về chúng tôi
          </Link>
          <span
            className={`deco${
              pathname.includes("/about") ? " active" : " "
            } group-hover:w-2/3`}></span>
        </li>
        <li className="flex flex-col group">
          <Link
            href="/contact"
            className={`link${
              pathname.includes("/contact") ? " text-blue-500" : " "
            }`}>
            Liên hệ
          </Link>
          <span
            className={`deco${
              pathname.includes("/contact") ? " active" : " "
            } group-hover:w-2/3`}></span>
        </li>
      </ul>
    </nav>
  );
}

export function MobileNavBar() {
  const pathname = usePathname();

  return (
    <Sheet>
      <SheetTrigger className="lg:hidden grow phone-l:text-right phone-l:text-lg sm:text-xl">
        <FontAwesomeIcon
          icon={faBars}
          size="xl"
          className="phone-l:me-6 min-[500px]:me-8"
        />
      </SheetTrigger>
      <SheetContent side={"left"}>
        <nav className="text-xl font-medium tracking-[0.25px] mt-10">
          <ul>
            <li className="flex flex-col group w-max mb-4">
              <SheetClose asChild>
                <Link href="/" className="link">
                  Trang chủ
                </Link>
              </SheetClose>
              <span
                className={`deco${
                  pathname.match(/^\/$/g) ? " active" : " "
                } group-hover:w-1/2`}></span>
            </li>
            <li className="flex flex-col group w-max mb-4">
              <SheetClose asChild>
                <Link href="/about" className="link">
                  Về chúng tôi
                </Link>
              </SheetClose>
              <span
                className={`deco${
                  pathname.includes("/about") ? " active" : " "
                } group-hover:w-1/2`}></span>
            </li>
            <li className="flex flex-col group w-max mb-4">
              <SheetClose asChild>
                <Link href="/contact" className="link">
                  Liên hệ
                </Link>
              </SheetClose>
              <span
                className={`deco${
                  pathname.includes("/contact") ? " active" : " "
                } group-hover:w-1/2`}></span>
            </li>
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
