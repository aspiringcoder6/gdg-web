import "./Header.css";
import logo from "@/assets/image/logo.png";
import Image from "next/image";
import NavBar from "../NavBar/NavBar";

export default function Header() {
  return (
    <header className="header">
      <Image src={logo} alt="GDSC logo" width={400} />
      <NavBar />
    </header>
  );
}
