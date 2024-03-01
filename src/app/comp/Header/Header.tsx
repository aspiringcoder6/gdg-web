import "./Header.css";
import logo from "@/assets/image/logo.png";
import Image from "next/image";
import NavBar from "../NavBar/NavBar";
import Link from "next/link";

export default function Header() {
  return (
    <header className="header">
      <Link href="/">
        <Image src={logo} alt="GDSC logo" width={375} />
      </Link>
      <NavBar />
    </header>
  );
}
