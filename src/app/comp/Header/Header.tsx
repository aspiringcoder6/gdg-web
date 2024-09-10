import "./Header.scss";
import logo from "@/assets/images/logos/long logo.png";
import Image from "next/image";
import { NavBar, MobileNavBar } from "../NavBar/NavBar";
import Link from "next/link";
import Banner from "../Homepage/RecruitsComp/Banner/Banner";

export default function Header() {
  return (
    <section className="sticky top-0 z-50">
      <header className="header" id="header">
        <Link href="/">
          <Image src={logo} alt="GDSC logo" width={375} className="logo" />
        </Link>
        <NavBar />
        <MobileNavBar />
      </header>
      <Banner />
    </section>
  );
}
