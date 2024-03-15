import type { Metadata } from "next";
import ContactForm from "@/app/comp/ContactForm/ContactForm";
import Image from "next/image";
import hero from "@/assets/image/hero.png";
import Link from "next/link";
import "@/app/contact/page.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";

export const metadata: Metadata = {
  title: "Liên hệ | GDSC-HUST",
};

export default function Contact() {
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
    </main>
  );
}
