import type { Metadata } from "next";
import ContactForm from "@/app/comp/ContactForm/ContactForm";
import Image from "next/image";
import hero from "@/assets/image/hero.png";

export const metadata: Metadata = {
  title: "Liên hệ | GDSC-HUST",
};

export default function Contact() {
  return (
    <main className="h-full">
      <section className="h-[500px] bg-red-300 flex justify-center items-center text-7xl">
        Banner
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
