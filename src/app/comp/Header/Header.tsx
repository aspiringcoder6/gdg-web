import "./Header.scss";
import logo from "@/assets/images/logos/gdg_hust_horizontal_colored.png";
import Image from "next/image";
import { NavBar, MobileNavBar } from "../NavBar/NavBar";
import Link from "next/link";

export default function Header() {
  return (
    <header className="header" id="header">
      <Link href="/">
        <Image src={logo} alt="GDSC logo" width={476} className="logo" />
      </Link>
      <NavBar />
      <MobileNavBar />
    </header>
  );
}
